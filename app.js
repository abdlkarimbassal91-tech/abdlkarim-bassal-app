(() => {
  "use strict";

  const translations = {
    ar: {
      navHome:"الرئيسية",navAbout:"من أنا",navContent:"المحتوى",navContact:"تواصل معي",
      admin:"لوحة التحكم",welcome:"الموقع الرسمي",heroTitle:"أهلاً بكم في",
      heroText:"صانع محتوى أشارك من خلال منصاتي مقاطع ورسائل وتذكيرات هادفة، وأسعى إلى نشر الكلمة الطيبة والمعلومة النافعة بأسلوب واضح وقريب من القلب.",
      discover:"اكتشف المحتوى",aboutEyebrow:"نبذة",aboutTitle:"من أنا",
      aboutText:"صانع محتوى أشارك من خلال منصاتي مقاطع ورسائل وتذكيرات هادفة، وأسعى إلى نشر الكلمة الطيبة والمعلومة النافعة بأسلوب واضح وقريب من القلب.",
      latest:"آخر المنشورات",contentTitle:"المحتوى",loading:"جارٍ تحميل المحتوى...",
      stayConnected:"ابقَ على تواصل",contactTitle:"تابعني على منصات التواصل",rights:"جميع الحقوق محفوظة",
      loginNote:"سجّل الدخول بحساب المشرف في Supabase.",email:"البريد الإلكتروني",password:"كلمة المرور",
      login:"تسجيل الدخول",signedIn:"تم تسجيل الدخول",logout:"تسجيل الخروج",
      postTitleLabel:"عنوان المنشور",postDescription:"وصف مختصر",postUrl:"رابط المحتوى (اختياري)",
      postType:"نوع المحتوى",video:"فيديو",article:"مقال",link:"رابط",savePost:"حفظ المنشور",
      cancel:"إلغاء",managePosts:"إدارة المنشورات",open:"فتح المحتوى",noPosts:"لا توجد منشورات بعد.",
      loginSuccess:"تم تسجيل الدخول",loginError:"تعذّر تسجيل الدخول. تحقق من البيانات.",
      saveSuccess:"تم حفظ المنشور",saveError:"تعذّر حفظ المنشور. تحقق من إعدادات قاعدة البيانات.",
      delete:"حذف",edit:"تعديل",deleteConfirm:"هل تريد حذف هذا المنشور؟",deleted:"تم الحذف",
      configMissing:"إعدادات Supabase غير جاهزة.",networkError:"تعذّر الاتصال بالخادم."
    },
    de: {
      navHome:"Startseite",navAbout:"Über mich",navContent:"Inhalte",navContact:"Kontakt",
      admin:"Adminbereich",welcome:"Offizielle Website",heroTitle:"Willkommen bei",
      heroText:"Ich erstelle Inhalte und teile über meine Plattformen Videos, Botschaften und wertvolle Erinnerungen. Dabei möchte ich freundliche Worte und nützliche Informationen klar und verständlich verbreiten.",
      discover:"Inhalte entdecken",aboutEyebrow:"Überblick",aboutTitle:"Über mich",
      aboutText:"Ich erstelle Inhalte und teile über meine Plattformen Videos, Botschaften und wertvolle Erinnerungen. Dabei möchte ich freundliche Worte und nützliche Informationen klar und verständlich verbreiten.",
      latest:"Neueste Beiträge",contentTitle:"Inhalte",loading:"Inhalte werden geladen...",
      stayConnected:"In Verbindung bleiben",contactTitle:"Folge mir auf sozialen Medien",rights:"Alle Rechte vorbehalten",
      loginNote:"Melde dich mit deinem Supabase-Administratorkonto an.",email:"E-Mail-Adresse",password:"Passwort",
      login:"Anmelden",signedIn:"Angemeldet",logout:"Abmelden",postTitleLabel:"Beitragstitel",
      postDescription:"Kurzbeschreibung",postUrl:"Inhaltslink (optional)",postType:"Inhaltstyp",
      video:"Video",article:"Artikel",link:"Link",savePost:"Beitrag speichern",cancel:"Abbrechen",
      managePosts:"Beiträge verwalten",open:"Inhalt öffnen",noPosts:"Noch keine Beiträge vorhanden.",
      loginSuccess:"Erfolgreich angemeldet",loginError:"Anmeldung fehlgeschlagen. Zugangsdaten prüfen.",
      saveSuccess:"Beitrag gespeichert",saveError:"Speichern fehlgeschlagen. Datenbankeinstellungen prüfen.",
      delete:"Löschen",edit:"Bearbeiten",deleteConfirm:"Diesen Beitrag wirklich löschen?",deleted:"Gelöscht",
      configMissing:"Supabase-Konfiguration fehlt.",networkError:"Serververbindung fehlgeschlagen."
    },
    en: {
      navHome:"Home",navAbout:"About",navContent:"Content",navContact:"Contact",
      admin:"Admin panel",welcome:"Official website",heroTitle:"Welcome to",
      heroText:"I create content and share videos, messages, and thoughtful reminders across my platforms, aiming to spread kind words and useful information in a clear, approachable way.",
      discover:"Explore content",aboutEyebrow:"About",aboutTitle:"About me",
      aboutText:"I create content and share videos, messages, and thoughtful reminders across my platforms, aiming to spread kind words and useful information in a clear, approachable way.",
      latest:"Latest posts",contentTitle:"Content",loading:"Loading content...",
      stayConnected:"Stay connected",contactTitle:"Follow me on social media",rights:"All rights reserved",
      loginNote:"Sign in with your Supabase administrator account.",email:"Email address",password:"Password",
      login:"Sign in",signedIn:"Signed in",logout:"Sign out",postTitleLabel:"Post title",
      postDescription:"Short description",postUrl:"Content URL (optional)",postType:"Content type",
      video:"Video",article:"Article",link:"Link",savePost:"Save post",cancel:"Cancel",
      managePosts:"Manage posts",open:"Open content",noPosts:"No posts yet.",
      loginSuccess:"Signed in successfully",loginError:"Sign-in failed. Check your credentials.",
      saveSuccess:"Post saved",saveError:"Could not save. Check database setup.",
      delete:"Delete",edit:"Edit",deleteConfirm:"Delete this post?",deleted:"Deleted",
      configMissing:"Supabase configuration is missing.",networkError:"Could not connect to the server."
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const state = { lang: "ar", supabase: null, user: null, posts: [] };
  const els = {
    lang: $("#languageSelect"), menu: $("#menuButton"), nav: $("#mainNav"),
    modal: $("#adminModal"), loginArea: $("#loginArea"), editorArea: $("#editorArea"),
    posts: $("#postsGrid"), adminPosts: $("#adminPosts"), toast: $("#toast")
  };

  function t(key) { return (translations[state.lang] && translations[state.lang][key]) || translations.ar[key] || key; }

  function applyLanguage(lang) {
    if (!translations[lang]) lang = "ar";
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const key = node.dataset.i18n;
      if (translations[lang][key]) node.textContent = translations[lang][key];
    });
    document.querySelectorAll("#postType option[data-i18n]").forEach(option => {
      option.textContent = t(option.dataset.i18n);
    });
    els.lang.value = lang;
    els.menu.setAttribute("aria-label", lang === "ar" ? "فتح القائمة" : lang === "de" ? "Menü öffnen" : "Open menu");
    try { renderPosts(); } catch (error) { console.error("Posts language refresh:", error); }
    try { renderAdminPosts(); } catch (error) { console.error("Admin language refresh:", error); }
    try { localStorage.setItem("ab-language", lang); } catch (_) {}
  }

  function setMenu(open) {
    els.nav.classList.toggle("open", open);
    els.menu.setAttribute("aria-expanded", String(open));
    els.nav.setAttribute("aria-hidden", String(!open));
  }

  // Core navigation and language controls are initialized early and independently.
  if (els.menu && els.nav) {
    els.menu.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      setMenu(els.menu.getAttribute("aria-expanded") !== "true");
    });
  }
  if (els.lang) {
    els.lang.addEventListener("change", event => applyLanguage(event.target.value));
  }
  function showModal() {
    els.modal.classList.add("open");
    els.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setMenu(false);
    updateAuthView();
  }
  function hideModal() {
    els.modal.classList.remove("open");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    window.setTimeout(() => els.toast.classList.remove("show"), 2800);
  }
  function safeUrl(value) {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch (_) { return ""; }
  }
  function escapeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    }[ch]));
  }
  function typeLabel(type) {
    return type === "video" ? t("video") : type === "article" ? t("article") : t("link");
  }
  function renderPosts() {
    if (!state.posts.length) {
      els.posts.innerHTML = `<div class="empty-state">${escapeText(t("noPosts"))}</div>`;
      return;
    }
    els.posts.innerHTML = state.posts.map(post => {
      const url = safeUrl(post.url);
      return `<article class="post-card">
        <span class="post-type">${escapeText(typeLabel(post.type))}</span>
        <h3>${escapeText(post.title)}</h3>
        <p>${escapeText(post.description || "")}</p>
        ${url ? `<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(t("open"))} ↗</a>` : ""}
      </article>`;
    }).join("");
  }
  function renderAdminPosts() {
    if (!els.adminPosts || !state.user) return;
    els.adminPosts.innerHTML = state.posts.map(post => `
      <div class="admin-post-row">
        <span>${escapeText(post.title)}</span>
        <div>
          <button type="button" data-edit="${escapeText(post.id)}">${escapeText(t("edit"))}</button>
          <button type="button" data-delete="${escapeText(post.id)}">${escapeText(t("delete"))}</button>
        </div>
      </div>`).join("") || `<p class="panel-note">${escapeText(t("noPosts"))}</p>`;
  }
  async function loadPosts() {
    if (!state.supabase) {
      els.posts.innerHTML = `<div class="empty-state">${escapeText(t("configMissing"))}</div>`;
      return;
    }
    const { data, error } = await state.supabase.from(window.APP_CONFIG.POSTS_TABLE)
      .select("id,title,description,url,type,created_at").order("created_at", { ascending: false });
    if (error) {
      console.error("Load posts:", error);
      els.posts.innerHTML = `<div class="empty-state">${escapeText(t("networkError"))}</div>`;
      return;
    }
    state.posts = data || [];
    renderPosts();
    renderAdminPosts();
  }
  function updateAuthView() {
    const signedIn = !!state.user;
    els.loginArea.hidden = signedIn;
    els.editorArea.hidden = !signedIn;
    renderAdminPosts();
  }
  function resetPostForm() {
    $("#postForm").reset();
    $("#postId").value = "";
  }
  async function initSupabase() {
    const cfg = window.APP_CONFIG;
    if (!cfg || !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase?.createClient) {
      console.error("Supabase config or library unavailable.");
      return;
    }
    state.supabase = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    const { data } = await state.supabase.auth.getSession();
    state.user = data.session?.user || null;
    state.supabase.auth.onAuthStateChange((_event, session) => {
      state.user = session?.user || null;
      updateAuthView();
      if (state.user) loadPosts();
    });
    updateAuthView();
    await loadPosts();
  }

  if (els.nav) els.nav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
    if (event.target.closest("#adminOpenButton")) showModal();
  });
  $("#adminCloseButton").addEventListener("click", hideModal);
  els.modal.addEventListener("click", event => {
    if (event.target.matches("[data-close-modal]")) hideModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { hideModal(); setMenu(false); }
  });
  $("#loginForm").addEventListener("submit", async event => {
    event.preventDefault();
    if (!state.supabase) return toast(t("configMissing"));
    const email = $("#adminEmail").value.trim();
    const password = $("#adminPassword").value;
    const { data, error } = await state.supabase.auth.signInWithPassword({ email, password });
    if (error) { console.error(error); return toast(t("loginError")); }
    state.user = data.user;
    updateAuthView();
    toast(t("loginSuccess"));
    await loadPosts();
  });
  $("#logoutButton").addEventListener("click", async () => {
    if (state.supabase) await state.supabase.auth.signOut();
    state.user = null;
    updateAuthView();
  });
  $("#postForm").addEventListener("submit", async event => {
    event.preventDefault();
    if (!state.user || !state.supabase) return;
    const id = $("#postId").value;
    const record = {
      title: $("#postTitle").value.trim(),
      description: $("#postDescription").value.trim(),
      url: safeUrl($("#postUrl").value.trim()) || null,
      type: $("#postType").value,
      updated_at: new Date().toISOString()
    };
    const request = id
      ? state.supabase.from(window.APP_CONFIG.POSTS_TABLE).update(record).eq("id", id)
      : state.supabase.from(window.APP_CONFIG.POSTS_TABLE).insert(record);
    const { error } = await request;
    if (error) { console.error(error); return toast(t("saveError")); }
    resetPostForm();
    toast(t("saveSuccess"));
    await loadPosts();
  });
  $("#cancelEditButton").addEventListener("click", resetPostForm);
  els.adminPosts.addEventListener("click", async event => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");
    if (editButton) {
      const post = state.posts.find(item => String(item.id) === editButton.dataset.edit);
      if (!post) return;
      $("#postId").value = post.id;
      $("#postTitle").value = post.title || "";
      $("#postDescription").value = post.description || "";
      $("#postUrl").value = post.url || "";
      $("#postType").value = post.type || "video";
      $("#postTitle").focus();
    }
    if (deleteButton) {
      if (!window.confirm(t("deleteConfirm"))) return;
      const { error } = await state.supabase.from(window.APP_CONFIG.POSTS_TABLE).delete().eq("id", deleteButton.dataset.delete);
      if (error) { console.error(error); return toast(t("saveError")); }
      toast(t("deleted"));
      await loadPosts();
    }
  });

  $("#currentYear").textContent = new Date().getFullYear();
  let savedLang = "ar";
  try { savedLang = localStorage.getItem("ab-language") || "ar"; } catch (_) {}
  applyLanguage(savedLang);
  initSupabase();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(err => console.warn("Service worker:", err)));
  }
})();