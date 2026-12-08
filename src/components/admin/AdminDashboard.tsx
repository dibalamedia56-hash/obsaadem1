import { useState, useEffect, FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Database,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  Lock,
  LogOut,
  Plus,
  Share2,
  ShieldAlert,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import {
  ContactInquiry,
  SiteProfile,
  usePortfolio,
} from '../../context/PortfolioContext';
import {
  ArticleItem,
  GalleryItem,
  ProjectItem,
  SocialChannel,
} from '../../data/portfolioData';
import AdminImageInput from './AdminImageInput';

type AdminTab =
  | 'profile'
  | 'projects'
  | 'articles'
  | 'gallery'
  | 'social'
  | 'inbox';

const TABS: { id: AdminTab; label: string; icon: typeof UserIcon }[] = [
  { id: 'profile', label: 'Profile & About', icon: UserIcon },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'articles', label: 'Articles', icon: FileText },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'social', label: 'Social Links', icon: Share2 },
  { id: 'inbox', label: 'Inbox & Contact', icon: Inbox },
];

interface AdminDashboardProps {
  onExitAdmin: () => void;
}

export default function AdminDashboard({ onExitAdmin }: AdminDashboardProps) {
  const {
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
    hasRemoteData,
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
    loadContactMessages,
    updateContactMessageStatus,
    deleteContactMessage,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Profile Editor State
  const [profileForm, setProfileForm] = useState<SiteProfile>(profile);
  useEffect(() => {
    setProfileForm(profile);
  }, [profile]);

  // Project Editor State
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectDraft, setProjectDraft] = useState<{
    id: string;
    title: string;
    category: ProjectItem['category'];
    year: string;
    summary: string;
    description: string;
    deliverablesText: string;
    impact: string;
    image: string;
    imageAlt: string;
    url: string;
    urlLabel: string;
    order: number;
  }>({
    id: '',
    title: '',
    category: 'Artificial Intelligence',
    year: '2026',
    summary: '',
    description: '',
    deliverablesText: '',
    impact: '',
    image: '/src/assets/images/project_ai_workspace_1796737558901.jpg',
    imageAlt: '',
    url: '',
    urlLabel: 'Visit Website',
    order: 0,
  });

  // Article Editor State
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [articleDraft, setArticleDraft] = useState<{
    id: string;
    title: string;
    category: string;
    date: string;
    readTime: string;
    excerpt: string;
    keyTakeaway: string;
    paragraphsText: string;
    order: number;
  }>({
    id: '',
    title: '',
    category: 'Design Engineering',
    date: 'December 2026',
    readTime: '5 min read',
    excerpt: '',
    keyTakeaway: '',
    paragraphsText: '',
    order: 0,
  });

  // Gallery Editor State
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryDraft, setGalleryDraft] = useState<{
    id: string;
    title: string;
    medium: string;
    year: string;
    cameraNote: string;
    caption: string;
    image: string;
    imageAlt: string;
    span: GalleryItem['span'];
    isVectorPlate: boolean;
    order: number;
  }>({
    id: '',
    title: '',
    medium: 'Visual Study',
    year: '2026',
    cameraNote: '35mm · Digital',
    caption: '',
    image: '/src/assets/images/gallery_gold_monolith_1796737558978.jpg',
    imageAlt: '',
    span: 'standard',
    isVectorPlate: false,
    order: 0,
  });

  // Social Editor State
  const [editingSocialId, setEditingSocialId] = useState<string | null>(null);
  const [socialDraft, setSocialDraft] = useState<{
    id: string;
    platform: string;
    iconKey: SocialChannel['id'];
    handle: string;
    focus: string;
    url: string;
    order: number;
  }>({
    id: '',
    platform: '',
    iconKey: 'instagram',
    handle: '',
    focus: '',
    url: '',
    order: 0,
  });

  // Inbox State
  const [messages, setMessages] = useState<ContactInquiry[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const showToast = (type: 'success' | 'error', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  useEffect(() => {
    if (isAdmin && activeTab === 'inbox') {
      setLoadingMessages(true);
      loadContactMessages()
        .then(setMessages)
        .catch(() => setMessages([]))
        .finally(() => setLoadingMessages(false));
    }
  }, [isAdmin, activeTab, loadContactMessages]);

  // 1. Auth Loading Gate
  if (!authReady || checkingAdmin) {
    return (
      <div className="min-h-screen bg-[#050505] text-[#F4F1EA] flex items-center justify-center p-6">
        <div className="max-w-sm w-full p-8 rounded-2xl bg-[#0D0D10] border border-white/[0.08] text-center space-y-4">
          <div className="w-10 h-10 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin mx-auto" />
          <p className="text-sm text-[#A39E93]">Verifying administrator session...</p>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated Login Gate (Public visitors see ONLY this gate)
  if (!user) {
    return (
      <div className="min-h-screen bg-[#050505] text-[#F4F1EA] flex items-center justify-center p-5">
        <div className="max-w-md w-full p-8 sm:p-10 rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/30 space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-semibold tracking-[0.14em] text-[#F4F1EA]">
              OBSA ADEM
            </span>
            <span className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
              <Lock className="w-4 h-4" />
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
              Admin Portal Access
            </h1>
            <p className="text-sm leading-relaxed text-[#A39E93]">
              Sign in with an authorized Google administrator account to manage portfolio content,
              projects, writing, gallery plates, and contact settings.
            </p>
          </div>

          {authError && (
            <p className="text-xs text-amber-400 bg-amber-950/30 border border-amber-500/30 rounded-lg p-3">
              {authError}
            </p>
          )}

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => signInWithGoogle().catch(() => {})}
              className="w-full py-3.5 px-5 min-h-[46px] rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-sm font-semibold transition-colors cursor-pointer"
            >
              Sign In with Google
            </button>

            <button
              type="button"
              onClick={onExitAdmin}
              className="w-full py-3 px-5 min-h-[44px] rounded-lg border border-white/15 hover:border-[#D4AF37]/50 text-[#A39E93] hover:text-[#F4F1EA] text-xs font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Public Portfolio</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. Authenticated Non-Admin Access Denial Gate
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#050505] text-[#F4F1EA] flex items-center justify-center p-5">
        <div className="max-w-md w-full p-8 sm:p-10 rounded-2xl bg-[#0D0D10] border border-red-500/30 space-y-6">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
            <ShieldAlert className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
              Access Restricted
            </h1>
            <p className="text-sm leading-relaxed text-[#A39E93]">
              The account <span className="text-[#F4F1EA] font-medium">{user.email}</span> is not
              authorized as an OBSA ADEM administrator. Public visitors cannot access dashboard
              controls.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="flex-1 py-3 px-4 min-h-[44px] rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold transition-colors cursor-pointer"
            >
              Switch Account
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="flex-1 py-3 px-4 min-h-[44px] rounded-lg border border-white/15 hover:border-[#D4AF37]/50 text-[#F4F1EA] text-xs font-medium transition-colors cursor-pointer"
            >
              Back to Portfolio
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Handlers for Admin Mutations
  const handleInitDatabase = async () => {
    setBusy(true);
    try {
      await initializeDatabaseFromDefaults();
      showToast('success', 'Cloud portfolio initialized in Firestore.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Initialization failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateSiteProfile(profileForm);
      showToast('success', 'Profile, About Me, and Contact settings saved.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save profile.');
    } finally {
      setBusy(false);
    }
  };

  const startNewProject = () => {
    setEditingProjectId('__new__');
    setProjectDraft({
      id: '',
      title: '',
      category: 'Artificial Intelligence',
      year: '2026',
      summary: '',
      description: '',
      deliverablesText: 'Web Experience, Digital Innovation',
      impact: '',
      image: '/src/assets/images/project_ai_workspace_1796737558901.jpg',
      imageAlt: '',
      url: '',
      urlLabel: 'Visit Website',
      order: projects.length,
    });
  };

  const startEditProject = (p: ProjectItem, idx: number) => {
    setEditingProjectId(p.id);
    setProjectDraft({
      id: p.id,
      title: p.title,
      category: p.category,
      year: p.year,
      summary: p.summary,
      description: p.description,
      deliverablesText: p.deliverables.join(', '),
      impact: p.impact,
      image: p.image,
      imageAlt: p.imageAlt,
      url: p.url || '',
      urlLabel: p.urlLabel || 'Visit Website',
      order: idx,
    });
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const deliverables = projectDraft.deliverablesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveProject(
        editingProjectId === '__new__' ? projectDraft.title : projectDraft.id,
        {
          title: projectDraft.title,
          category: projectDraft.category,
          year: projectDraft.year,
          summary: projectDraft.summary,
          description: projectDraft.description || projectDraft.summary,
          deliverables: deliverables.length ? deliverables : ['Digital Project'],
          impact: projectDraft.impact || projectDraft.summary,
          image: projectDraft.image,
          imageAlt: projectDraft.imageAlt || `${projectDraft.title} preview`,
          url: projectDraft.url || undefined,
          urlLabel: projectDraft.url ? projectDraft.urlLabel || 'Visit Website' : undefined,
        },
        projectDraft.order
      );
      setEditingProjectId(null);
      showToast('success', 'Project saved to Firestore.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save project.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    setBusy(true);
    try {
      await deleteProject(id);
      if (editingProjectId === id) setEditingProjectId(null);
      showToast('success', 'Project deleted.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const startNewArticle = () => {
    setEditingArticleId('__new__');
    setArticleDraft({
      id: '',
      title: '',
      category: 'Digital Innovation',
      date: 'December 2026',
      readTime: '5 min read',
      excerpt: '',
      keyTakeaway: '',
      paragraphsText: '',
      order: articles.length,
    });
  };

  const startEditArticle = (a: ArticleItem, idx: number) => {
    setEditingArticleId(a.id);
    setArticleDraft({
      id: a.id,
      title: a.title,
      category: a.category,
      date: a.date,
      readTime: a.readTime,
      excerpt: a.excerpt,
      keyTakeaway: a.keyTakeaway,
      paragraphsText: a.paragraphs.join('\n\n'),
      order: idx,
    });
  };

  const handleSaveArticle = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const paragraphs = articleDraft.paragraphsText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      await saveArticle(
        editingArticleId === '__new__' ? articleDraft.title : articleDraft.id,
        {
          title: articleDraft.title,
          category: articleDraft.category,
          date: articleDraft.date,
          readTime: articleDraft.readTime,
          excerpt: articleDraft.excerpt,
          keyTakeaway: articleDraft.keyTakeaway || articleDraft.excerpt,
          paragraphs: paragraphs.length ? paragraphs : [articleDraft.excerpt],
        },
        articleDraft.order
      );
      setEditingArticleId(null);
      showToast('success', 'Article saved.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save article.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    setBusy(true);
    try {
      await deleteArticle(id);
      if (editingArticleId === id) setEditingArticleId(null);
      showToast('success', 'Article deleted.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const startNewGallery = () => {
    setEditingGalleryId('__new__');
    setGalleryDraft({
      id: '',
      title: '',
      medium: 'Visual Study',
      year: '2026',
      cameraNote: '35mm · Digital',
      caption: '',
      image: '/src/assets/images/gallery_gold_monolith_1796737558978.jpg',
      imageAlt: '',
      span: 'standard',
      isVectorPlate: false,
      order: gallery.length,
    });
  };

  const startEditGallery = (g: GalleryItem, idx: number) => {
    setEditingGalleryId(g.id);
    setGalleryDraft({
      id: g.id,
      title: g.title,
      medium: g.medium,
      year: g.year,
      cameraNote: g.cameraNote,
      caption: g.caption,
      image: g.image || '',
      imageAlt: g.imageAlt,
      span: g.span,
      isVectorPlate: Boolean(g.isVectorPlate),
      order: idx,
    });
  };

  const handleSaveGallery = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveGalleryItem(
        editingGalleryId === '__new__' ? galleryDraft.title : galleryDraft.id,
        {
          title: galleryDraft.title,
          medium: galleryDraft.medium,
          year: galleryDraft.year,
          cameraNote: galleryDraft.cameraNote,
          caption: galleryDraft.caption,
          image: galleryDraft.isVectorPlate ? undefined : galleryDraft.image,
          imageAlt: galleryDraft.imageAlt || galleryDraft.title,
          span: galleryDraft.span,
          isVectorPlate: galleryDraft.isVectorPlate,
        },
        galleryDraft.order
      );
      setEditingGalleryId(null);
      showToast('success', 'Gallery item saved.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save gallery plate.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    setBusy(true);
    try {
      await deleteGalleryItem(id);
      if (editingGalleryId === id) setEditingGalleryId(null);
      showToast('success', 'Gallery item removed.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  const startNewSocial = () => {
    setEditingSocialId('__new__');
    setSocialDraft({
      id: '',
      platform: '',
      iconKey: 'instagram',
      handle: '',
      focus: '',
      url: 'https://',
      order: socialLinks.length,
    });
  };

  const startEditSocial = (s: SocialChannel & { docId?: string }, idx: number) => {
    const docId = s.docId || s.id;
    setEditingSocialId(docId);
    setSocialDraft({
      id: docId,
      platform: s.platform,
      iconKey: s.id,
      handle: s.handle,
      focus: s.focus,
      url: s.url,
      order: idx,
    });
  };

  const handleSaveSocial = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveSocialLink(
        editingSocialId === '__new__' ? socialDraft.platform : socialDraft.id,
        {
          platform: socialDraft.platform,
          iconKey: socialDraft.iconKey,
          handle: socialDraft.handle,
          focus: socialDraft.focus,
          url: socialDraft.url,
        } as Omit<SocialChannel, 'id'> & { iconKey: SocialChannel['id'] },
        socialDraft.order
      );
      setEditingSocialId(null);
      showToast('success', 'Social link updated.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Could not save social link.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteSocial = async (id: string) => {
    setBusy(true);
    try {
      await deleteSocialLink(id);
      if (editingSocialId === id) setEditingSocialId(null);
      showToast('success', 'Social link removed.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusy(false);
    }
  };

  // 4. Verified Admin Workspace
  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F1EA] flex flex-col">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 h-16 bg-[#08080A]/95 backdrop-blur-md border-b border-white/[0.08] px-4 sm:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.12em] text-[#D4AF37] whitespace-nowrap">
            OBSA ADEM
          </span>
          <span className="text-white/25" aria-hidden="true">/</span>
          <span className="text-xs sm:text-sm text-[#A39E93] truncate">
            Admin · {TABS.find((t) => t.id === activeTab)?.label}
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden md:inline text-xs text-[#A39E93] mr-2">{user.email}</span>
          <button
            type="button"
            onClick={onExitAdmin}
            className="px-3.5 py-2 text-xs font-medium text-[#F4F1EA] border border-white/15 hover:border-[#D4AF37]/50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            View Live Site
          </button>
          <button
            type="button"
            onClick={() => signOutAdmin()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-[1400px] w-full mx-auto flex flex-col lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#08080A]/50 p-4 lg:p-6">
          <nav aria-label="Admin Sections" className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37] text-[#050505] font-semibold'
                      : 'text-[#A39E93] hover:text-[#F4F1EA] hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {!hasRemoteData && (
            <div className="mt-6 p-4 rounded-xl bg-[#0D0D10] border border-[#D4AF37]/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
                <Database className="w-4 h-4" />
                <span>Sync Cloud Database</span>
              </div>
              <p className="text-xs text-[#A39E93] leading-relaxed">
                Initialize Firestore with your current portfolio records so all sections are
                immediately editable.
              </p>
              <button
                type="button"
                disabled={busy}
                onClick={handleInitDatabase}
                className="w-full py-2 px-3 rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
              >
                {busy ? 'Syncing...' : 'Initialize Firestore'}
              </button>
            </div>
          )}
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-6 min-w-0">
          {notice && (
            <div
              role="status"
              className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-4 ${
                notice.type === 'success'
                  ? 'bg-[#0D0D10] border-[#D4AF37]/50 text-[#F4F1EA]'
                  : 'bg-red-950/30 border-red-500/40 text-red-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {notice.type === 'success' && <Check className="w-4 h-4 text-[#D4AF37]" />}
                <span>{notice.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="text-xs text-[#A39E93] hover:text-[#F4F1EA] cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* TAB 1: PROFILE & ABOUT ME */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-6 max-w-3xl">
              <div className="space-y-1">
                <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                  Profile, About Me &amp; Contact Info
                </h1>
                <p className="text-sm text-[#A39E93]">
                  Update your homepage introduction, profile photo, biography, and public contact email.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#0D0D10] border border-white/[0.08] space-y-5">
                <AdminImageInput
                  label="Profile Photo"
                  value={profileForm.profileImageUrl}
                  onChange={(url) => setProfileForm({ ...profileForm, profileImageUrl: url })}
                  folder="profile"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/[0.08]">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Website Brand Name</label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Public Contact Email</label>
                    <input
                      type="email"
                      required
                      maxLength={160}
                      value={profileForm.contactEmail}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, contactEmail: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#F4F1EA]">Homepage Heading</label>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={profileForm.headline}
                    onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#F4F1EA]">Tagline</label>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={profileForm.tagline}
                    onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#F4F1EA]">Homepage Introduction</label>
                  <textarea
                    rows={3}
                    required
                    maxLength={500}
                    value={profileForm.heroIntro}
                    onChange={(e) => setProfileForm({ ...profileForm, heroIntro: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="space-y-4 pt-3 border-t border-white/[0.08]">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">About Section Headline</label>
                    <input
                      type="text"
                      required
                      maxLength={200}
                      value={profileForm.aboutHeading}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, aboutHeading: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Biography — Paragraph 1</label>
                    <textarea
                      rows={2}
                      required
                      maxLength={1000}
                      value={profileForm.aboutBio1}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, aboutBio1: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Biography — Paragraph 2</label>
                    <textarea
                      rows={2}
                      required
                      maxLength={1000}
                      value={profileForm.aboutBio2}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, aboutBio2: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Personal Vision Statement</label>
                    <textarea
                      rows={2}
                      required
                      maxLength={1000}
                      value={profileForm.aboutVision}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, aboutVision: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-6 py-3 min-h-[44px] rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {busy ? 'Saving...' : 'Save Profile Changes'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                    Manage Projects
                  </h1>
                  <p className="text-sm text-[#A39E93]">
                    Add, edit, or delete digital projects and upload custom preview images.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewProject}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {editingProjectId && (
                <form
                  onSubmit={handleSaveProject}
                  className="p-6 rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/35 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                      {editingProjectId === '__new__' ? 'New Project' : `Edit ${projectDraft.title}`}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingProjectId(null)}
                      className="text-xs text-[#A39E93] hover:text-[#F4F1EA] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <AdminImageInput
                    label="Project Cover Image"
                    value={projectDraft.image}
                    onChange={(url) => setProjectDraft({ ...projectDraft, image: url })}
                    folder="projects"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Project Title</label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={projectDraft.title}
                        onChange={(e) => setProjectDraft({ ...projectDraft, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Category</label>
                      <select
                        value={projectDraft.category}
                        onChange={(e) =>
                          setProjectDraft({
                            ...projectDraft,
                            category: e.target.value as ProjectItem['category'],
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      >
                        <option value="Artificial Intelligence">Artificial Intelligence</option>
                        <option value="Digital Media">Digital Media</option>
                        <option value="Social Platform">Social Platform</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Year</label>
                      <input
                        type="text"
                        required
                        maxLength={12}
                        value={projectDraft.year}
                        onChange={(e) => setProjectDraft({ ...projectDraft, year: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">
                        Website / Channel URL (optional)
                      </label>
                      <input
                        type="url"
                        maxLength={1000}
                        value={projectDraft.url}
                        onChange={(e) => setProjectDraft({ ...projectDraft, url: e.target.value })}
                        placeholder="https://..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Link Button Label</label>
                      <input
                        type="text"
                        maxLength={60}
                        value={projectDraft.urlLabel}
                        onChange={(e) =>
                          setProjectDraft({ ...projectDraft, urlLabel: e.target.value })
                        }
                        placeholder="Visit Website"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Short Summary</label>
                    <textarea
                      rows={2}
                      required
                      maxLength={400}
                      value={projectDraft.summary}
                      onChange={(e) => setProjectDraft({ ...projectDraft, summary: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Full Description</label>
                    <textarea
                      rows={3}
                      required
                      maxLength={2500}
                      value={projectDraft.description}
                      onChange={(e) =>
                        setProjectDraft({ ...projectDraft, description: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">
                        Focus Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        required
                        value={projectDraft.deliverablesText}
                        onChange={(e) =>
                          setProjectDraft({ ...projectDraft, deliverablesText: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Impact Statement</label>
                      <input
                        type="text"
                        required
                        maxLength={400}
                        value={projectDraft.impact}
                        onChange={(e) => setProjectDraft({ ...projectDraft, impact: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-6 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {busy ? 'Saving...' : 'Save Project'}
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((p, idx) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl bg-[#0D0D10] border border-white/[0.08] flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover bg-[#141418] shrink-0"
                      />
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs text-[#D4AF37]">
                          {p.category} · {p.year}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#F4F1EA] truncate">
                          {p.title}
                        </h3>
                        <p className="text-xs text-[#A39E93] line-clamp-2">{p.summary}</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditProject(p, idx)}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#F4F1EA] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeleteProject(p.id)}
                        aria-label={`Delete ${p.title}`}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/15 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ARTICLES */}
          {activeTab === 'articles' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                    Featured Writing &amp; Articles
                  </h1>
                  <p className="text-sm text-[#A39E93]">
                    Publish new essays or edit existing articles.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewArticle}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Article</span>
                </button>
              </div>

              {editingArticleId && (
                <form
                  onSubmit={handleSaveArticle}
                  className="p-6 rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/35 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-semibold">
                      {editingArticleId === '__new__' ? 'New Article' : `Edit ${articleDraft.title}`}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingArticleId(null)}
                      className="text-xs text-[#A39E93] hover:text-[#F4F1EA] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-medium text-[#F4F1EA]">Article Title</label>
                      <input
                        type="text"
                        required
                        maxLength={180}
                        value={articleDraft.title}
                        onChange={(e) => setArticleDraft({ ...articleDraft, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Category</label>
                      <input
                        type="text"
                        required
                        maxLength={80}
                        value={articleDraft.category}
                        onChange={(e) =>
                          setArticleDraft({ ...articleDraft, category: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-[#F4F1EA]">Date</label>
                        <input
                          type="text"
                          required
                          maxLength={40}
                          value={articleDraft.date}
                          onChange={(e) => setArticleDraft({ ...articleDraft, date: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-[#F4F1EA]">Read Time</label>
                        <input
                          type="text"
                          required
                          maxLength={30}
                          value={articleDraft.readTime}
                          onChange={(e) =>
                            setArticleDraft({ ...articleDraft, readTime: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Excerpt</label>
                    <textarea
                      rows={2}
                      required
                      maxLength={500}
                      value={articleDraft.excerpt}
                      onChange={(e) => setArticleDraft({ ...articleDraft, excerpt: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">
                      Article Body (separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={6}
                      required
                      value={articleDraft.paragraphsText}
                      onChange={(e) =>
                        setArticleDraft({ ...articleDraft, paragraphsText: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Key Takeaway Quote</label>
                    <input
                      type="text"
                      required
                      maxLength={500}
                      value={articleDraft.keyTakeaway}
                      onChange={(e) =>
                        setArticleDraft({ ...articleDraft, keyTakeaway: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-6 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {busy ? 'Saving...' : 'Save Article'}
                    </button>
                  </div>
                </form>
              )}

              <div className="divide-y divide-white/[0.08] rounded-2xl bg-[#0D0D10] border border-white/[0.08]">
                {articles.map((a, idx) => (
                  <div key={a.id} className="p-5 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-[#D4AF37]">
                        {a.category} · {a.date} · {a.readTime}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                        {a.title}
                      </h3>
                      <p className="text-xs text-[#A39E93]">{a.excerpt}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditArticle(a, idx)}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#F4F1EA] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeleteArticle(a.id)}
                        aria-label={`Delete ${a.title}`}
                        className="p-2 rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/15 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PORTFOLIO GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                    Portfolio Gallery
                  </h1>
                  <p className="text-sm text-[#A39E93]">
                    Upload new visual plates, update captions, or adjust grid sizing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewGallery}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Plate</span>
                </button>
              </div>

              {editingGalleryId && (
                <form
                  onSubmit={handleSaveGallery}
                  className="p-6 rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/35 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-semibold">
                      {editingGalleryId === '__new__' ? 'New Gallery Plate' : `Edit ${galleryDraft.title}`}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingGalleryId(null)}
                      className="text-xs text-[#A39E93] hover:text-[#F4F1EA] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  {!galleryDraft.isVectorPlate && (
                    <AdminImageInput
                      label="Gallery Plate Image"
                      value={galleryDraft.image}
                      onChange={(url) => setGalleryDraft({ ...galleryDraft, image: url })}
                      folder="gallery"
                    />
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Title</label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={galleryDraft.title}
                        onChange={(e) => setGalleryDraft({ ...galleryDraft, title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Medium</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={galleryDraft.medium}
                        onChange={(e) => setGalleryDraft({ ...galleryDraft, medium: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Grid Span</label>
                      <select
                        value={galleryDraft.span}
                        onChange={(e) =>
                          setGalleryDraft({
                            ...galleryDraft,
                            span: e.target.value as GalleryItem['span'],
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      >
                        <option value="standard">Standard (1x1)</option>
                        <option value="wide">Wide (2x1)</option>
                        <option value="tall">Tall (1x2)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Year</label>
                      <input
                        type="text"
                        required
                        maxLength={12}
                        value={galleryDraft.year}
                        onChange={(e) => setGalleryDraft({ ...galleryDraft, year: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Camera / Format Note</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={galleryDraft.cameraNote}
                        onChange={(e) =>
                          setGalleryDraft({ ...galleryDraft, cameraNote: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Caption</label>
                    <textarea
                      rows={2}
                      required
                      maxLength={500}
                      value={galleryDraft.caption}
                      onChange={(e) => setGalleryDraft({ ...galleryDraft, caption: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-6 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {busy ? 'Saving...' : 'Save Gallery Plate'}
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {gallery.map((g, idx) => (
                  <div
                    key={g.id}
                    className="p-4 rounded-2xl bg-[#0D0D10] border border-white/[0.08] space-y-3"
                  >
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#141418] flex items-center justify-center">
                      {g.image ? (
                        <img
                          src={g.image}
                          alt={g.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-display text-lg text-[#D4AF37]">Vector Plate</span>
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#D4AF37]">
                          {g.medium} · {g.span}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#F4F1EA] truncate">
                          {g.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditGallery(g, idx)}
                          className="px-2.5 py-1 text-xs rounded-lg border border-white/15 hover:border-[#D4AF37] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleDeleteGallery(g.id)}
                          aria-label={`Delete ${g.title}`}
                          className="p-1.5 rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/15 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SOCIAL MEDIA LINKS */}
          {activeTab === 'social' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                    Manage Social Media Links
                  </h1>
                  <p className="text-sm text-[#A39E93]">
                    Add, edit, or remove social media profiles displayed across the site.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startNewSocial}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Social Link</span>
                </button>
              </div>

              {editingSocialId && (
                <form
                  onSubmit={handleSaveSocial}
                  className="p-6 rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/35 space-y-4 max-w-2xl"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-semibold">
                      {editingSocialId === '__new__' ? 'Add Social Channel' : `Edit ${socialDraft.platform}`}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingSocialId(null)}
                      className="text-xs text-[#A39E93] hover:text-[#F4F1EA] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Platform Name</label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={socialDraft.platform}
                        onChange={(e) =>
                          setSocialDraft({ ...socialDraft, platform: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Icon</label>
                      <select
                        value={socialDraft.iconKey}
                        onChange={(e) =>
                          setSocialDraft({
                            ...socialDraft,
                            iconKey: e.target.value as SocialChannel['id'],
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      >
                        <option value="snapchat">Snapchat</option>
                        <option value="facebook">Facebook</option>
                        <option value="tiktok">TikTok</option>
                        <option value="youtube">YouTube</option>
                        <option value="x">X (Twitter)</option>
                        <option value="instagram">Instagram</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F4F1EA]">Handle</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={socialDraft.handle}
                        onChange={(e) => setSocialDraft({ ...socialDraft, handle: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Profile URL (https://)</label>
                    <input
                      type="url"
                      required
                      maxLength={1000}
                      value={socialDraft.url}
                      onChange={(e) => setSocialDraft({ ...socialDraft, url: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F4F1EA]">Description</label>
                    <input
                      type="text"
                      required
                      maxLength={250}
                      value={socialDraft.focus}
                      onChange={(e) => setSocialDraft({ ...socialDraft, focus: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/12 text-sm text-[#F4F1EA]"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-6 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E8C967] text-[#050505] text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {busy ? 'Saving...' : 'Save Social Link'}
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {socialLinks.map((s, idx) => {
                  const docId = (s as SocialChannel & { docId?: string }).docId || s.id;
                  return (
                    <div
                      key={docId}
                      className="p-5 rounded-2xl bg-[#0D0D10] border border-white/[0.08] flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs text-[#D4AF37]">{s.handle}</p>
                        <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                          {s.platform}
                        </h3>
                        <p className="text-xs text-[#A39E93] truncate">{s.url}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditSocial(s, idx)}
                          className="px-3 py-1.5 text-xs rounded-lg border border-white/15 hover:border-[#D4AF37] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleDeleteSocial(docId)}
                          aria-label={`Delete ${s.platform}`}
                          className="p-2 rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/15 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 6: INBOX & CONTACT */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                    Contact Inquiries &amp; Email
                  </h1>
                  <p className="text-sm text-[#A39E93]">
                    Protected visitor messages sent through the public Contact Me form.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className="px-4 py-2 text-xs font-medium rounded-lg border border-white/15 hover:border-[#D4AF37] text-[#F4F1EA] cursor-pointer"
                >
                  Edit Contact Email ({profile.contactEmail})
                </button>
              </div>

              {loadingMessages ? (
                <div className="p-8 rounded-2xl bg-[#0D0D10] border border-white/[0.08] text-sm text-[#A39E93]">
                  Loading inquiries...
                </div>
              ) : messages.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#0D0D10] border border-white/[0.08] text-center space-y-2">
                  <p className="font-display text-2xl text-[#F4F1EA]">No messages yet</p>
                  <p className="text-sm text-[#A39E93]">
                    Submissions from the public Contact Me form will appear securely here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-white/[0.08] rounded-2xl bg-[#0D0D10] border border-white/[0.08]">
                  {messages.map((m) => (
                    <div key={m.id} className="p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#D4AF37] tabular-nums">
                            {m.topic} · {m.createdAtLabel} · {m.status === 'reviewed' ? 'Reviewed' : 'New'}
                          </p>
                          <h3 className="font-display text-xl font-semibold text-[#F4F1EA]">
                            {m.name} ({m.email})
                          </h3>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              const nextStatus = m.status === 'new' ? 'reviewed' : 'new';
                              await updateContactMessageStatus(m.id, nextStatus);
                              setMessages((prev) =>
                                prev.map((x) => (x.id === m.id ? { ...x, status: nextStatus } : x))
                              );
                            }}
                            className="px-3 py-1.5 text-xs rounded-lg border border-white/15 hover:border-[#D4AF37] cursor-pointer"
                          >
                            {m.status === 'new' ? 'Mark Reviewed' : 'Reopen'}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteContactMessage(m.id);
                              setMessages((prev) => prev.filter((x) => x.id !== m.id));
                            }}
                            aria-label={`Delete message from ${m.name}`}
                            className="p-2 rounded-lg border border-red-500/30 text-red-300 hover:bg-red-500/15 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-[#A39E93] leading-relaxed">{m.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
