
const $ = s => document.querySelector(s);

const translations = {
  ar: {
    home:"الرئيسية", about:"نبذة عني", content:"المحتوى", social:"تابعني", admin:"لوحة التحكم",
    welcome:"أهلاً بكم في منصتي الرسمية",
    tagline:"محتوى هادف، تذكير نافع، ورسائل تصل إلى القلب.",
    explore:"اكتشف المحتوى", follow:"تابع حساباتي",
    aboutEyebrow:"من أنا", aboutTitle:"مرحباً، أنا عبدالكريم",
    aboutText:"صانع محتوى أشارك من خلال منصاتي مقاطع ورسائل وتذكيرات هادفة. يسعدني وجودك هنا، وأتمنى أن تجد في المحتوى ما ينفعك.",
    quote:"كن سبباً في نشر الخير، ولو بكلمة طيبة.",
    latest:"آخر الأعمال", contentTitle:"المحتوى والمنشورات",
    updated:"منشورات مباشرة من قاعدة البيانات",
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
    save:"حفظ التعديل", cancel:"إلغاء",
    loading:"جارٍ تحميل المحتوى...",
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
    postUrl:"Video or post URL (optional)",
    postType:"Content type", publish:"Add to page",
    yourPosts:"Your posts",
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

function tr(k) {
  return translations[lang][k] || translations.ar[k] || k;
}

function safe(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;",
    '"':"&quot;", "'":"&#39;"
  }[c]));
}

function message(s, err = false) {
  $("#authMessage").textContent = s;
  $("#authMessage").style.color = err ? "#ffaaaa" : "#b9d6b7";
}

function setLang(v) {
  lang = v;
  document.documentElement.lang = v;
  document.body.dir = v === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i]").forEach(el => {
    el.textContent = tr(el.dataset.i);
  });

  $("#postType").innerHTML =
    `<option value="video">${tr("video")}</option>
     <option value="reminder">${tr("reminder")}</option>
     <option value="post">${tr("post")}</option>`;

  render();
}

function render() {
  const box = $("#posts");
  const admin = $("#adminPosts");

  box.innerHTML = "";
  admin.innerHTML = "";
  $("#empty").style.display = posts.length ? "none" : "block";

  posts.forEach(p => {
    let article = document.createElement("article");
    article.className = "post";

    article.innerHTML =
      `<span class="tag">${safe(tr(p.content_type || p.type))}</span>
       <h3>${safe(p.title)}</h3>
       <p>${safe(p.description || p.desc || "")}</p>
       ${p.url ? `<a href="${safe(p.url)}" target="_blank" rel="noopener">${tr("open")} ↗</a>` : ""}`;

    box.append(article);

    if (session) {
      let row = document.createElement("div");
      row.className = "admin-post";

      row.innerHTML =
        `<span>${safe(p.title)}</span>
         <span>
           <button type="button" data-edit="${safe(p.id)}">${tr("edit")}</button>
           <button type="button" data-del="${safe(p.id)}">${tr("delete")} ×</button>
         </span>`;

      admin.append(row);
    }
  });

  admin.querySelectorAll("[data-del]").forEach(b => {
    b.onclick = () => deletePost(b.dataset.del);
  });

  admin.querySelectorAll("[data-edit]").forEach(b => {
    b.onclick = () => editPost(b.dataset.edit);
  });
}

function setAuthUI() {
  const logged = !!session;
  $("#authBox").hidden = logged;
  $("#adminArea").hidden = !logged;

  if (logged) {
    $("#adminArea").removeAttribute("hidden");
  } else {
    $("#adminArea").setAttribute("hidden", "");
  }
}

async function loadPosts() {
  if (!supabase) {
    $("#empty").textContent = tr("configMissing");
    return;
  }

  $("#empty").textContent = tr("loading");

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    $("#empty").textContent = "Unable to load posts: " + error.message;
    return;
  }

  posts = data || [];
  render();
}

async function login(e) {
  e.preventDefault();

  if (!supabase) {
    message(tr("configMissing"), true);
    return;
  }

  const email = $("#adminEmail").value.trim();
  const password = $("#adminPassword").value;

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
  await supabase.auth.signOut();
  session = null;
  setAuthUI();
  render();
}

async function deletePost(id) {
  if (!confirm(tr("delete") + "?")) return;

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
  const p = posts.find(x => x.id === id);
  if (!p) return;

  editingId = id;
  $("#postTitle").value = p.title;
  $("#postDesc").value = p.description || "";
  $("#postUrl").value = p.url || "";
  $("#postType").value = p.content_type || "video";
  $("#postForm").querySelector('button[type="submit"]').textContent = tr("save");
  $("#postTitle").focus();
}

$("#lang").addEventListener("change", e => setLang(e.target.value));

$("#adminOpen").onclick = () => {
  $("#adminModal").classList.add("show");
  $("#adminModal").setAttribute("aria-hidden", "false");
};

$("#adminClose").onclick = () => {
  $("#adminModal").classList.remove("show");
  $("#adminModal").setAttribute("aria-hidden", "true");
};

$("#adminModal").onclick = e => {
  if (e.target.id === "adminModal") $("#adminClose").click();
};

$("#menuBtn").onclick = () => {
  $("#nav").classList.toggle("open");
};

$("#nav").querySelectorAll("a").forEach(a => {
  a.onclick = () => $("#nav").classList.remove("open");
});

$("#loginForm").onsubmit = login;
$("#logoutBtn").onclick = logout;

$("#postForm").onsubmit = async e => {
  e.preventDefault();

  if (!session) {
    message(tr("needLogin"), true);
    return;
  }

  let url = $("#postUrl").value.trim();

  if (url && !/^https?:\/\//i.test(url)) {
    message(tr("badUrl"), true);
    return;
  }

  const payload = {
    title: $("#postTitle").value.trim(),
    description: $("#postDesc").value.trim(),
    url,
    content_type: $("#postType").value
  };

  let result;

  if (editingId) {
    result = await supabase.from("posts").update(payload).eq("id", editingId);
  } else {
    result = await supabase.from("posts").insert(payload);
  }

  if (result.error) {
    message(result.error.message, true);
    return;
  }

  editingId = null;
  e.target.reset();
  $("#postForm").querySelector('button[type="submit"]').textContent = tr("publish");
  message(tr("saved"));
  await loadPosts();
};

$("#exportBtn").onclick = () => {
  let blob = new Blob([JSON.stringify(posts, null, 2)], {
    type: "application/json"
  });

  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "abdlkarim-posts-backup.json";
  a.click();
  URL.revokeObjectURL(a.href);
};

$("#year").textContent = new Date().getFullYear();
setLang("ar");

const cfg = window.APP_CONFIG || {};

if (
  window.supabase &&
  cfg.SUPABASE_URL &&
  !cfg.SUPABASE_URL.includes("PASTE_") &&
  cfg.SUPABASE_ANON_KEY &&
  !cfg.SUPABASE_ANON_KEY.includes("PASTE_")
) {
  supabase = window.supabase.createClient(
    cfg.SUPABASE_URL,
    cfg.SUPABASE_ANON_KEY
  );

  supabase.auth.getSession().then(({ data }) => {
    session = data.session;
    setAuthUI();
    loadPosts();
  });

  supabase.auth.onAuthStateChange((_event, s) => {
    session = s;
    setAuthUI();
    if (s) loadPosts();
    else render();
  });
} else {
  $("#empty").textContent = tr("configMissing");
  $("#authBox").hidden = false;
  setAuthUI();
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
