
const $ = (selector) => document.querySelector(selector);

const translations = {
  ar: {
    home:"الرئيسية", about:"نبذة عني", content:"المحتوى", social:"تابعني",
    admin:"لوحة التحكم", welcome:"أهلاً بكم في منصتي الرسمية",
    tagline:"محتوى هادف، تذكير نافع، ورسائل تصل إلى القلب.",
    explore:"اكتشف المحتوى", follow:"تابع حساباتي", aboutEyebrow:"من أنا",
    aboutTitle:"مرحباً، أنا عبدالكريم",
    aboutText:"صانع محتوى أشارك من خلال منصاتي مقاطع ورسائل وتذكيرات هادفة. يسعدني وجودك هنا، وأتمنى أن تجد في المحتوى ما ينفعك.",
    quote:"كن سبباً في نشر الخير، ولو بكلمة طيبة.", latest:"آخر الأعمال",
    contentTitle:"المحتوى والمنشورات", updated:"منشورات مباشرة من قاعدة البيانات",
    empty:"لا توجد منشورات حالياً. عد لاحقاً للاطلاع على الجديد.",
    community:"مجتمعنا الرقمي", socialTitle:"تابعني على منصات التواصل",
    socialText:"اختر منصتك المفضلة وكن على تواصل معي.",
    youtube:"الفيديوهات والقناة", facebook:"الصفحة الرسمية",
    allLinks:"جميع الروابط", closing:"شكراً لزيارتكم",
    rights:"جميع الحقوق محفوظة", creatorTools:"مساحة خاصة بصانع المحتوى",
    dashboard:"لوحة التحكم",
    cloudNote:"سجّل الدخول بحساب المدير لإدارة المحتوى المنشور للجميع.",
    emailLabel:"البريد الإلكتروني", passwordLabel:"كلمة المرور",
    login:"تسجيل الدخول", loggedIn:"تم تسجيل الدخول",
    logout:"تسجيل الخروج", postTitle:"عنوان المنشور",
    postDesc:"وصف مختصر", postUrl:"رابط الفيديو أو المنشور (اختياري)",
    postType:"نوع المحتوى", publish:"إضافة إلى الصفحة",
    yourPosts:"منشوراتك",
    security:"لا تضع كلمات مرور حساباتك الاجتماعية داخل هذا التطبيق.",
    video:"فيديو", reminder:"تذكير", post:"منشور",
    open:"فتح المحتوى", delete:"حذف", edit:"تعديل",
    save:"حفظ التعديل", cancel:"إلغاء", loading:"جارٍ تحميل المحتوى...",
    configMissing:"أكمل إعداد config.js وربط Supabase أولاً.",
    loginFailed:"تعذّر تسجيل الدخول. تحقق من البريد وكلمة المرور.",
    saved:"تم حفظ المنشور.", deleted:"تم حذف المنشور.",
    needLogin:"يجب تسجيل الدخول أولاً.",
    badUrl:"يرجى إدخال رابط يبدأ بـ https:// أو http://"
  },

  de: {
    home:"Startseite", about:"Über mich", content:"Inhalte", social:"Folge mir",
    admin:"Dashboard", welcome:"Willkommen auf meiner offiziellen Plattform",
    tagline:"Sinnvolle Inhalte, wertvolle Erinnerungen und Botschaften fürs Herz.",
    explore:"Inhalte entdecken", follow:"Meinen Kanälen folgen",
    aboutEyebrow:"Über mich", aboutTitle:"Hallo, ich bin Abdlkarim",
    aboutText:"Ich bin Content Creator und teile über meine Plattformen Videos, Botschaften und wertvolle Erinnerungen. Schön, dass du hier bist.",
    quote:"Sei ein Grund dafür, Gutes zu verbreiten – auch mit einem freundlichen Wort.",
    latest:"Neueste Inhalte", contentTitle:"Inhalte und Beiträge",
    updated:"Beiträge live aus der Datenbank",
    empty:"Zurzeit gibt es keine Beiträge.",
    community:"Unsere digitale Community",
    socialTitle:"Folge mir auf Social Media",
    socialText:"Wähle deine bevorzugte Plattform.",
    youtube:"Videos und Kanal", facebook:"Offizielle Seite",
    allLinks:"Alle Links", closing:"Danke für deinen Besuch",
    rights:"Alle Rechte vorbehalten", creatorTools:"Creator-Bereich",
    dashboard:"Dashboard",
    cloudNote:"Melde dich als Administrator an, um öffentliche Inhalte zu verwalten.",
    emailLabel:"E-Mail-Adresse", passwordLabel:"Passwort",
    login:"Anmelden", loggedIn:"Angemeldet", logout:"Abmelden",
    postTitle:"Beitragstitel", postDesc:"Kurzbeschreibung",
    postUrl:"Video- oder Beitragslink (optional)",
    postType:"Inhaltstyp", publish:"Zur Seite hinzufügen",
    yourPosts:"Deine Beiträge",
    security:"Gib niemals Passwörter deiner Social-Media-Konten hier ein.",
    video:"Video", reminder:"Erinnerung", post:"Beitrag",
    open:"Inhalt öffnen", delete:"Löschen", edit:"Bearbeiten",
    save:"Änderungen speichern", cancel:"Abbrechen",
    loading:"Inhalte werden geladen...",
    configMissing:"Bitte zuerst config.js und Supabase einrichten.",
    loginFailed:"Anmeldung fehlgeschlagen. Prüfe E-Mail und Passwort.",
    saved:"Beitrag gespeichert.", deleted:"Beitrag gelöscht.",
    needLogin:"Bitte zuerst anmelden.",
    badUrl:"Bitte eine gültige http(s)-URL eingeben."
  },

  en: {
    home:"Home", about:"About", content:"Content", social:"Follow me",
    admin:"Dashboard", welcome:"Welcome to my official platform",
    tagline:"Meaningful content, beneficial reminders, and messages from the heart.",
    explore:"Explore content", follow:"Follow my channels",
    aboutEyebrow:"About me", aboutTitle:"Hello, I'm Abdlkarim",
    aboutText:"I'm a content creator sharing videos, messages, and meaningful reminders across my platforms. I'm glad you're here.",
    quote:"Be a reason goodness spreads, even through a kind word.",
    latest:"Latest work", contentTitle:"Content and posts",
    updated:"Live posts from the database",
    empty:"There are no posts yet. Please check back soon.",
    community:"Our digital community",
    socialTitle:"Follow me on social media",
    socialText:"Choose your preferred platform and stay connected.",
    youtube:"Videos and channel", facebook:"Official page",
    allLinks:"All links", closing:"Thank you for visiting",
    rights:"All rights reserved", creatorTools:"Creator workspace",
    dashboard:"Dashboard",
    cloudNote:"Sign in as the site owner to manage public content.",
    emailLabel:"Email address", passwordLabel:"Password",
    login:"Sign in", loggedIn:"Signed in", logout:"Sign out",
    postTitle:"Post title", postDesc:"Short description",
    postUrl:"Video or post URL (optional)", postType:"Content type",
    publish:"Add to page", yourPosts:"Your posts",
    security:"Never enter your social account passwords here.",
    video:"Video", reminder:"Reminder", post:"Post",
    open:"Open content", delete:"Delete", edit:"Edit",
    save:"Save changes", cancel:"Cancel",
    loading:"Loading content...",
    configMissing:"Please configure config.js and Supabase first.",
    loginFailed:"Sign-in failed. Check your email and password.",
    saved:"Post saved.", deleted:"Post deleted.",
    needLogin:"Please sign in first.",
    badUrl:"Please enter a valid http(s) URL."
  }
};

let lang = "ar";
let posts = [];
let editingId = null;
let supabase = null;
let session = null;

function tr(key) {
  return translations[lang]?.[key] || translations.ar[key] || key;
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  }[char]));
}

function message(text, error = false) {
  const element = $("#authMessage");
  if (!element) return;
  element.textContent = text;
  element.style.color = error ? "#ffaaaa" : "#b9d6b7";
}

/* تغيير اللغة من دون حذف حقول الإدخال */
function setLang(value) {
  if (!translations[value]) value = "ar";

  lang = value;
  document.documentElement.lang = value;
  document.body.dir = value === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i]").forEach(element => {
    const translated = tr(element.dataset.i);

    if (element.tagName === "LABEL") {
      const textNode = Array.from(element.childNodes).find(
        node => node.nodeType === Node.TEXT_NODE
      );

      if (textNode) {
        textNode.textContent = translated;
      }
    } else {
      element.textContent = translated;
    }
  });

  const postType = $("select#postType");

  if (postType) {
    postType.innerHTML = `
      <option value="video">${tr("video")}</option>
      <option value="reminder">${tr("reminder")}</option>
      <option value="post">${tr("post")}</option>
    `;
  }

  render();
}

function render() {
  const box = $("#posts");
  const admin = $("#adminPosts");
  const empty = $("#empty");

  if (!box || !admin || !empty) return;

  box.innerHTML = "";
  admin.innerHTML = "";

  empty.style.display = posts.length ? "none" : "block";

  posts.forEach(item => {
    const article = document.createElement("article");
    article.className = "post";

    article.innerHTML = `
      <span class="tag">${safe(tr(item.content_type || item.type))}</span>
      <h3>${safe(item.title)}</h3>
      <p>${safe(item.description || item.desc || "")}</p>
      ${
        item.url
          ? `<a href="${safe(item.url)}" target="_blank" rel="noopener">${tr("open")} ↗</a>`
          : ""
      }
    `;

    box.append(article);

    if (session) {
      const row = document.createElement("div");
      row.className = "admin-post";

      row.innerHTML = `
        <span>${safe(item.title)}</span>
        <span>
          <button type="button" data-edit="${safe(item.id)}">${tr("edit")}</button>
          <button type="button" data-del="${safe(item.id)}">${tr("delete")} ×</button>
        </span>
      `;

      admin.append(row);
    }
  });

  admin.querySelectorAll("[data-del]").forEach(button => {
    button.onclick = () => deletePost(button.dataset.del);
  });

  admin.querySelectorAll("[data-edit]").forEach(button => {
    button.onclick = () => editPost(button.dataset.edit);
  });
}

function setAuthUI() {
  const loggedIn = !!session;
  const authBox = $("#authBox");
  const adminArea = $("#adminArea");

  if (authBox) authBox.hidden = loggedIn;
  if (adminArea) adminArea.hidden = !loggedIn;
}

async function loadPosts() {
  const empty = $("#empty");

  if (!supabase) {
    if (empty) empty.textContent = tr("configMissing");
    return;
  }

  if (empty) empty.textContent = tr("loading");

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    if (empty) empty.textContent = "Unable to load posts: " + error.message;
    return;
  }

  posts = data || [];
  render();
}

async function login(event) {
  event.preventDefault();

  if (!supabase) {
    message(tr("configMissing"), true);
    return;
  }

  const email = $("#adminEmail")?.value.trim();
  const password = $("#adminPassword")?.value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    message(tr("loginFailed"), true);
    return;
  }

  session = data.session;
  setAuthUI();
  message("");
  await loadPosts();
}

async function logout() {
  if (!supabase) return;

  await supabase.auth.signOut();
  session = null;
  setAuthUI();
  render();
}

async function deletePost(id) {
  if (!supabase || !confirm(tr("delete") + "?")) return;

  const { error } = await supabase
    .from("posts")
    .delete()
    .eq("id", id);

  if (error) {
    message(error.message, true);
    return;
  }

  message(tr("deleted"));
  await loadPosts();
}

function editPost(id) {
  const item = posts.find(post => String(post.id) === String(id));
  if (!item) return;

  editingId = id;

  const title = $("input#postTitle");
  const description = $("textarea#postDesc");
  const url = $("input#postUrl");
  const type = $("select#postType");

  if (title) title.value = item.title || "";
  if (description) description.value = item.description || "";
  if (url) url.value = item.url || "";
  if (type) type.value = item.content_type || "video";

  const submitButton = $("#postForm button[type=submit]");
  if (submitButton) submitButton.textContent = tr("save");

  title?.focus();
}

/* تغيير اللغة */
const languageSelect = $("#lang");
if (languageSelect) {
  languageSelect.addEventListener("change", event => {
    setLang(event.target.value);
  });
}

/* فتح وإغلاق لوحة التحكم */
const adminOpen = $("#adminOpen");
if (adminOpen) {
  adminOpen.onclick = () => {
    $("#adminModal")?.classList.add("show");
    $("#adminModal")?.setAttribute("aria-hidden", "false");
  };
}

const adminClose = $("#adminClose");
if (adminClose) {
  adminClose.onclick = () => {
    $("#adminModal")?.classList.remove("show");
    $("#adminModal")?.setAttribute("aria-hidden", "true");
  };
}

const adminModal = $("#adminModal");
if (adminModal) {
  adminModal.onclick = event => {
    if (event.target.id === "adminModal") {
      adminClose?.click();
    }
  };
}

/* قائمة الهاتف */
const menuButton = $("#menuBtn");
const navigation = $("#nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
    });
  });
}

/* تسجيل الدخول والخروج */
const loginForm = $("#loginForm");
if (loginForm) loginForm.addEventListener("submit", login);

const logoutButton = $("#logoutBtn");
if (logoutButton) logoutButton.addEventListener("click", logout);

/* إضافة أو تعديل منشور */
const postForm = $("#postForm");

if (postForm) {
  postForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (!session || !supabase) {
      message(tr("needLogin"), true);
      return;
    }

    const title = $("input#postTitle");
    const description = $("textarea#postDesc");
    const urlField = $("input#postUrl");
    const typeField = $("select#postType");

    const url = urlField?.value.trim() || "";

    if (url && !/^https?:\/\//i.test(url)) {
      message(tr("badUrl"), true);
      return;
    }

    const payload = {
      title: title?.value.trim() || "",
      description: description?.value.trim() || "",
      url,
      content_type: typeField?.value || "video"
    };

    let result;

    if (editingId) {
      result = await supabase
        .from("posts")
        .update(payload)
        .eq("id", editingId);
    } else {
      result = await supabase
        .from("posts")
        .insert(payload);
    }

    if (result.error) {
      message(result.error.message, true);
      return;
    }

    editingId = null;
    postForm.reset();

    const submitButton = postForm.querySelector("button[type=submit]");
    if (submitButton) submitButton.textContent = tr("publish");

    message(tr("saved"));
    await loadPosts();
  });
}

/* تصدير نسخة احتياطية */
const exportButton = $("#exportBtn");

if (exportButton) {
  exportButton.onclick = () => {
    const blob = new Blob(
      [JSON.stringify(posts, null, 2)],
      { type: "application/json" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "abdlkarim-posts-backup.json";
    link.click();

    URL.revokeObjectURL(link.href);
  };
}

/* السنة الحالية */
const yearElement = $("#year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* تشغيل اللغة العربية أولاً */
setLang("ar");

/* إعداد Supabase */
const config = window.APP_CONFIG || {};

if (
  window.supabase &&
  config.SUPABASE_URL &&
  !config.SUPABASE_URL.includes("PASTE_") &&
  config.SUPABASE_ANON_KEY &&
  !config.SUPABASE_ANON_KEY.includes("PASTE_")
) {
  supabase = window.supabase.createClient(
    config.SUPABASE_URL,
    config.SUPABASE_ANON_KEY
  );

  supabase.auth.getSession().then(({ data }) => {
    session = data.session;
    setAuthUI();
    loadPosts();
  });

  supabase.auth.onAuthStateChange((_event, currentSession) => {
    session = currentSession;
    setAuthUI();

    if (currentSession) {
      loadPosts();
    } else {
      render();
    }
  });
} else {
  const empty = $("#empty");
  if (empty) empty.textContent = tr("configMissing");

  const authBox = $("#authBox");
  if (authBox) authBox.hidden = false;

  setAuthUI();
}

/* تسجيل Service Worker */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(error => {
    console.error("Service Worker error:", error);
  });
}
