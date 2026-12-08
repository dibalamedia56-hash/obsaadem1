import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isBootstrappedAdminEmail,
  OperationType,
} from '../lib/firebase';
import {
  ARTICLES,
  ArticleItem,
  CONTACT_EMAIL,
  GALLERY_ITEMS,
  GalleryItem,
  HERO_PORTRAIT,
  PROJECTS,
  ProjectItem,
  SOCIAL_CHANNELS,
  SocialChannel,
} from '../data/portfolioData';

export interface SiteProfile {
  name: string;
  headline: string;
  tagline: string;
  heroIntro: string;
  profileImageUrl: string;
  aboutHeading: string;
  aboutBio1: string;
  aboutBio2: string;
  aboutVision: string;
  contactEmail: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: 'new' | 'reviewed';
  createdAtLabel: string;
}

export const DEFAULT_SITE_PROFILE: SiteProfile = {
  name: 'OBSA ADEM',
  headline: "Hello, I'm Obsa Adem.",
  tagline: 'Creative Mind. Digital Vision. Future Innovation.',
  heroIntro:
    "I'm a creative digital enthusiast passionate about technology, artificial intelligence, media, and digital innovation. I enjoy transforming ideas into meaningful digital experiences.",
  profileImageUrl: HERO_PORTRAIT.src,
  aboutHeading: 'Transforming creative ideas into meaningful digital experiences.',
  aboutBio1:
    "I'm Obsa Adem, a creative digital enthusiast passionate about technology, artificial intelligence, media, and digital innovation.",
  aboutBio2:
    'I enjoy creating meaningful content, developing websites, exploring AI tools, and turning creative ideas into digital experiences.',
  aboutVision:
    'My vision is to use technology and creativity to inspire people, share knowledge, and build something meaningful for the future.',
  contactEmail: CONTACT_EMAIL,
};

export function sanitizeSlugId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || `item-${Date.now()}`;
}

export function isValidSafeUrl(url: string, allowEmpty = false): boolean {
  const trimmed = url.trim();
  if (!trimmed) return allowEmpty;
  if (trimmed.length > 1000) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/src/assets/images/') ||
    trimmed.startsWith('/assets/aistudio/')
  );
}

interface PortfolioContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  checkingAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;

  profile: SiteProfile;
  projects: ProjectItem[];
  articles: ArticleItem[];
  gallery: GalleryItem[];
  socialLinks: SocialChannel[];
  loadingPortfolio: boolean;
  hasRemoteData: boolean;

  refreshPortfolio: () => Promise<void>;
  initializeDatabaseFromDefaults: () => Promise<void>;
  updateSiteProfile: (next: SiteProfile) => Promise<void>;
  saveProject: (id: string, data: Omit<ProjectItem, 'id' | 'index'>, order: number) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  saveArticle: (id: string, data: Omit<ArticleItem, 'id'>, order: number) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  saveGalleryItem: (id: string, data: Omit<GalleryItem, 'id'>, order: number) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  saveSocialLink: (id: string, data: Omit<SocialChannel, 'id'>, order: number) => Promise<void>;
  deleteSocialLink: (id: string) => Promise<void>;
  submitContactMessage: (payload: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => Promise<void>;
  loadContactMessages: () => Promise<ContactInquiry[]>;
  updateContactMessageStatus: (id: string, status: 'new' | 'reviewed') => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_SITE_PROFILE);
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [articles, setArticles] = useState<ArticleItem[]>(ARTICLES);
  const [gallery, setGallery] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [socialLinks, setSocialLinks] = useState<SocialChannel[]>(SOCIAL_CHANNELS);
  const [loadingPortfolio, setLoadingPortfolio] = useState(true);
  const [hasRemoteData, setHasRemoteData] = useState(false);

  // Verify admin status safely on auth state change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError(null);
      if (!currentUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      setCheckingAdmin(true);
      try {
        if (isBootstrappedAdminEmail(currentUser)) {
          setIsAdmin(true);
        } else {
          const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
          setIsAdmin(adminSnap.exists() && currentUser.emailVerified);
        }
      } catch {
        setIsAdmin(false);
      } finally {
        setCheckingAdmin(false);
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  const refreshPortfolio = useCallback(async () => {
    setLoadingPortfolio(true);
    try {
      const [profileSnap, projectsSnap, articlesSnap, gallerySnap, socialSnap] =
        await Promise.all([
          getDoc(doc(db, 'siteSettings', 'profile')),
          getDocs(query(collection(db, 'projects'), orderBy('order', 'asc'), limit(50))),
          getDocs(query(collection(db, 'articles'), orderBy('order', 'asc'), limit(50))),
          getDocs(query(collection(db, 'gallery'), orderBy('order', 'asc'), limit(50))),
          getDocs(query(collection(db, 'socialLinks'), orderBy('order', 'asc'), limit(30))),
        ]);

      let remoteFound = false;

      if (profileSnap.exists()) {
        const d = profileSnap.data();
        const rawImg =
          typeof d.profileImageUrl === 'string'
            ? d.profileImageUrl
            : DEFAULT_SITE_PROFILE.profileImageUrl;
        const resolvedImg =
          rawImg === '/src/assets/images/hero_obsa_portrait_1796737559475.jpg'
            ? HERO_PORTRAIT.src
            : rawImg;
        setProfile({
          name: String(d.name || DEFAULT_SITE_PROFILE.name),
          headline: String(d.headline || DEFAULT_SITE_PROFILE.headline),
          tagline: String(d.tagline || DEFAULT_SITE_PROFILE.tagline),
          heroIntro: String(d.heroIntro || DEFAULT_SITE_PROFILE.heroIntro),
          profileImageUrl: resolvedImg,
          aboutHeading: String(d.aboutHeading || DEFAULT_SITE_PROFILE.aboutHeading),
          aboutBio1: String(d.aboutBio1 || DEFAULT_SITE_PROFILE.aboutBio1),
          aboutBio2: String(d.aboutBio2 || DEFAULT_SITE_PROFILE.aboutBio2),
          aboutVision: String(d.aboutVision || DEFAULT_SITE_PROFILE.aboutVision),
          contactEmail: String(d.contactEmail || DEFAULT_SITE_PROFILE.contactEmail),
        });
        remoteFound = true;
      }

      if (!projectsSnap.empty) {
        setProjects(
          projectsSnap.docs.map((docSnap, idx) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              index: String(idx + 1).padStart(2, '0'),
              title: String(d.title || ''),
              category: d.category as ProjectItem['category'],
              year: String(d.year || '2026'),
              summary: String(d.summary || ''),
              description: String(d.description || ''),
              deliverables: Array.isArray(d.deliverables) ? d.deliverables.map(String) : [],
              impact: String(d.impact || ''),
              image: String(d.image || ''),
              imageAlt: String(d.imageAlt || ''),
              url: d.url ? String(d.url) : undefined,
              urlLabel: d.urlLabel ? String(d.urlLabel) : undefined,
            };
          })
        );
        remoteFound = true;
      }

      if (!articlesSnap.empty) {
        setArticles(
          articlesSnap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              title: String(d.title || ''),
              category: String(d.category || ''),
              date: String(d.date || ''),
              readTime: String(d.readTime || ''),
              excerpt: String(d.excerpt || ''),
              keyTakeaway: String(d.keyTakeaway || ''),
              paragraphs: Array.isArray(d.paragraphs) ? d.paragraphs.map(String) : [],
            };
          })
        );
        remoteFound = true;
      }

      if (!gallerySnap.empty) {
        setGallery(
          gallerySnap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              title: String(d.title || ''),
              medium: String(d.medium || ''),
              year: String(d.year || '2026'),
              cameraNote: String(d.cameraNote || ''),
              caption: String(d.caption || ''),
              image: d.image ? String(d.image) : undefined,
              imageAlt: String(d.imageAlt || ''),
              span: (d.span as GalleryItem['span']) || 'standard',
              isVectorPlate: Boolean(d.isVectorPlate),
            };
          })
        );
        remoteFound = true;
      }

      if (!socialSnap.empty) {
        setSocialLinks(
          socialSnap.docs.map((docSnap) => {
            const d = docSnap.data();
            return {
              id: (d.iconKey || 'globe') as SocialChannel['id'],
              docId: docSnap.id,
              platform: String(d.platform || ''),
              handle: String(d.handle || ''),
              focus: String(d.focus || ''),
              url: String(d.url || ''),
            } as SocialChannel & { docId?: string };
          })
        );
        remoteFound = true;
      }

      setHasRemoteData(remoteFound);
    } catch {
      // Keep local defaults if offline or rules not yet initialized
    } finally {
      setLoadingPortfolio(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in could not be completed.';
      setAuthError(msg);
      throw err;
    }
  };

  const signOutAdmin = async () => {
    await signOut(auth);
    setIsAdmin(false);
  };

  const assertAdmin = () => {
    if (!auth.currentUser || !isAdmin) {
      throw new Error('Unauthorized: Admin authentication required.');
    }
  };

  const initializeDatabaseFromDefaults = async () => {
    assertAdmin();
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'siteSettings', 'profile'), {
        ...DEFAULT_SITE_PROFILE,
        updatedAt: serverTimestamp(),
      });

      PROJECTS.forEach((p, idx) => {
        batch.set(doc(db, 'projects', p.id), {
          title: p.title,
          category: p.category,
          year: p.year,
          summary: p.summary,
          description: p.description,
          deliverables: p.deliverables,
          impact: p.impact,
          image: p.image,
          imageAlt: p.imageAlt,
          ...(p.url ? { url: p.url } : {}),
          ...(p.urlLabel ? { urlLabel: p.urlLabel } : {}),
          order: idx,
          updatedAt: serverTimestamp(),
        });
      });

      ARTICLES.forEach((a, idx) => {
        batch.set(doc(db, 'articles', a.id), {
          title: a.title,
          category: a.category,
          date: a.date,
          readTime: a.readTime,
          excerpt: a.excerpt,
          keyTakeaway: a.keyTakeaway,
          paragraphs: a.paragraphs,
          order: idx,
          updatedAt: serverTimestamp(),
        });
      });

      GALLERY_ITEMS.forEach((g, idx) => {
        batch.set(doc(db, 'gallery', g.id), {
          title: g.title,
          medium: g.medium,
          year: g.year,
          cameraNote: g.cameraNote,
          caption: g.caption,
          ...(g.image ? { image: g.image } : {}),
          imageAlt: g.imageAlt,
          span: g.span,
          isVectorPlate: Boolean(g.isVectorPlate),
          order: idx,
          updatedAt: serverTimestamp(),
        });
      });

      SOCIAL_CHANNELS.forEach((s, idx) => {
        batch.set(doc(db, 'socialLinks', s.id), {
          platform: s.platform,
          iconKey: s.id,
          handle: s.handle,
          focus: s.focus,
          url: s.url,
          order: idx,
          updatedAt: serverTimestamp(),
        });
      });

      await batch.commit();
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch-init');
    }
  };

  const updateSiteProfile = async (next: SiteProfile) => {
    assertAdmin();
    if (!isValidSafeUrl(next.profileImageUrl, true)) {
      throw new Error(
        'Profile image URL must be empty or start with https://, /assets/aistudio/, or /src/assets/images/.'
      );
    }
    const path = 'siteSettings/profile';
    try {
      await setDoc(doc(db, 'siteSettings', 'profile'), {
        name: next.name.trim().slice(0, 80),
        headline: next.headline.trim().slice(0, 160),
        tagline: next.tagline.trim().slice(0, 160),
        heroIntro: next.heroIntro.trim().slice(0, 500),
        profileImageUrl: next.profileImageUrl.trim().slice(0, 1000),
        aboutHeading: next.aboutHeading.trim().slice(0, 200),
        aboutBio1: next.aboutBio1.trim().slice(0, 1000),
        aboutBio2: next.aboutBio2.trim().slice(0, 1000),
        aboutVision: next.aboutVision.trim().slice(0, 1000),
        contactEmail: next.contactEmail.trim().slice(0, 160),
        updatedAt: serverTimestamp(),
      });
      setProfile(next);
      setHasRemoteData(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveProject = async (
    id: string,
    data: Omit<ProjectItem, 'id' | 'index'>,
    order: number
  ) => {
    assertAdmin();
    if (!isValidSafeUrl(data.image)) {
      throw new Error('Project image URL must start with https:// or /src/assets/images/.');
    }
    if (data.url && !isValidSafeUrl(data.url, true)) {
      throw new Error('Project website URL must start with https://.');
    }
    const safeId = sanitizeSlugId(id);
    const path = `projects/${safeId}`;
    try {
      await setDoc(doc(db, 'projects', safeId), {
        title: data.title.trim().slice(0, 120),
        category: data.category,
        year: data.year.trim().slice(0, 12),
        summary: data.summary.trim().slice(0, 400),
        description: data.description.trim().slice(0, 2500),
        deliverables: data.deliverables.slice(0, 8).map((d) => d.trim().slice(0, 80)),
        impact: data.impact.trim().slice(0, 400),
        image: data.image.trim().slice(0, 1000),
        imageAlt: data.imageAlt.trim().slice(0, 300),
        ...(data.url?.trim() ? { url: data.url.trim().slice(0, 1000) } : {}),
        ...(data.urlLabel?.trim() ? { urlLabel: data.urlLabel.trim().slice(0, 60) } : {}),
        order: Math.max(0, Math.min(1000, Math.floor(order))),
        updatedAt: serverTimestamp(),
      });
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteProject = async (id: string) => {
    assertAdmin();
    const path = `projects/${id}`;
    try {
      await deleteDoc(doc(db, 'projects', id));
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveArticle = async (
    id: string,
    data: Omit<ArticleItem, 'id'>,
    order: number
  ) => {
    assertAdmin();
    const safeId = sanitizeSlugId(id);
    const path = `articles/${safeId}`;
    try {
      await setDoc(doc(db, 'articles', safeId), {
        title: data.title.trim().slice(0, 180),
        category: data.category.trim().slice(0, 80),
        date: data.date.trim().slice(0, 40),
        readTime: data.readTime.trim().slice(0, 30),
        excerpt: data.excerpt.trim().slice(0, 500),
        keyTakeaway: data.keyTakeaway.trim().slice(0, 500),
        paragraphs: data.paragraphs.slice(0, 20).map((p) => p.trim().slice(0, 3000)),
        order: Math.max(0, Math.min(1000, Math.floor(order))),
        updatedAt: serverTimestamp(),
      });
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteArticle = async (id: string) => {
    assertAdmin();
    const path = `articles/${id}`;
    try {
      await deleteDoc(doc(db, 'articles', id));
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveGalleryItem = async (
    id: string,
    data: Omit<GalleryItem, 'id'>,
    order: number
  ) => {
    assertAdmin();
    if (!data.isVectorPlate && data.image && !isValidSafeUrl(data.image, true)) {
      throw new Error('Gallery image URL must start with https:// or /src/assets/images/.');
    }
    const safeId = sanitizeSlugId(id);
    const path = `gallery/${safeId}`;
    try {
      await setDoc(doc(db, 'gallery', safeId), {
        title: data.title.trim().slice(0, 120),
        medium: data.medium.trim().slice(0, 100),
        year: data.year.trim().slice(0, 12),
        cameraNote: data.cameraNote.trim().slice(0, 100),
        caption: data.caption.trim().slice(0, 500),
        ...(data.image?.trim() ? { image: data.image.trim().slice(0, 1000) } : {}),
        imageAlt: data.imageAlt.trim().slice(0, 300),
        span: data.span,
        isVectorPlate: Boolean(data.isVectorPlate),
        order: Math.max(0, Math.min(1000, Math.floor(order))),
        updatedAt: serverTimestamp(),
      });
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteGalleryItem = async (id: string) => {
    assertAdmin();
    const path = `gallery/${id}`;
    try {
      await deleteDoc(doc(db, 'gallery', id));
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveSocialLink = async (
    id: string,
    data: Omit<SocialChannel, 'id'> & { iconKey?: SocialChannel['id'] },
    order: number
  ) => {
    assertAdmin();
    if (!data.url.trim().startsWith('https://')) {
      throw new Error('Social link URL must start with https://.');
    }
    const safeId = sanitizeSlugId(id);
    const path = `socialLinks/${safeId}`;
    try {
      await setDoc(doc(db, 'socialLinks', safeId), {
        platform: data.platform.trim().slice(0, 60),
        iconKey: data.iconKey || safeId,
        handle: data.handle.trim().slice(0, 100),
        focus: data.focus.trim().slice(0, 250),
        url: data.url.trim().slice(0, 1000),
        order: Math.max(0, Math.min(1000, Math.floor(order))),
        updatedAt: serverTimestamp(),
      });
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteSocialLink = async (id: string) => {
    assertAdmin();
    const path = `socialLinks/${id}`;
    try {
      await deleteDoc(doc(db, 'socialLinks', id));
      await refreshPortfolio();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const submitContactMessage = async (payload: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => {
    const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const path = `contactMessages/${id}`;
    try {
      await setDoc(doc(db, 'contactMessages', id), {
        name: payload.name.trim().slice(0, 100),
        email: payload.email.trim().slice(0, 160),
        topic: payload.topic.trim().slice(0, 100),
        message: payload.message.trim().slice(0, 2500),
        status: 'new',
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const loadContactMessages = async (): Promise<ContactInquiry[]> => {
    assertAdmin();
    const path = 'contactMessages';
    try {
      const snap = await getDocs(
        query(collection(db, path), orderBy('createdAt', 'desc'), limit(50))
      );
      return snap.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt?.toDate ? data.createdAt.toDate() : null;
        return {
          id: d.id,
          name: String(data.name || ''),
          email: String(data.email || ''),
          topic: String(data.topic || ''),
          message: String(data.message || ''),
          status: data.status === 'reviewed' ? 'reviewed' : 'new',
          createdAtLabel: ts ? ts.toLocaleDateString() : 'Recent',
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const updateContactMessageStatus = async (id: string, status: 'new' | 'reviewed') => {
    assertAdmin();
    const path = `contactMessages/${id}`;
    try {
      await updateDoc(doc(db, 'contactMessages', id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteContactMessage = async (id: string) => {
    assertAdmin();
    const path = `contactMessages/${id}`;
    try {
      await deleteDoc(doc(db, 'contactMessages', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        checkingAdmin,
        authError,
        signInWithGoogle,
        signOutAdmin,
        profile,
        projects,
        articles,
        gallery,
        socialLinks,
        loadingPortfolio,
        hasRemoteData,
        refreshPortfolio,
        initializeDatabaseFromDefaults,
        updateSiteProfile,
        saveProject,
        deleteProject,
        saveArticle,
        deleteArticle,
        saveGalleryItem,
        deleteGalleryItem,
        saveSocialLink,
        deleteSocialLink,
        submitContactMessage,
        loadContactMessages,
        updateContactMessageStatus,
        deleteContactMessage,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
