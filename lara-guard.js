// حماية صفحات الملازم: أضف في <head> كل ملزمة <script src="../lara-guard.js"></script>
(async () => {
  const html = document.documentElement;
  html.style.visibility = 'hidden';
  const out = () => location.replace(new URL('./', src));
  const src = document.currentScript.src;
  try {
    const [app, A, F] = await Promise.all(['app', 'auth', 'firestore'].map(n => import(`https://www.gstatic.com/firebasejs/13.5.1/firebase-${n}.js`)));
    const fb = app.initializeApp({ apiKey: 'AIzaSyAVP8GeK3LGTMum57hFFN6WEHKE-tvOKVQ', authDomain: 'lara-show.firebaseapp.com', projectId: 'lara-show', appId: '1:836765177428:web:99bf00b8d957788e9a3fc1' });
    const C = await import('https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js');
    C.initializeAppCheck(fb, { provider: new C.ReCaptchaEnterpriseProvider('6LdAW1IuAAAAAAd5oARtEDiKDR_Rqt1dwto3xTvv'), isTokenAutoRefreshEnabled: true });
    const db = F.getFirestore(fb);
    A.onAuthStateChanged(A.getAuth(fb), async u => {
      try {
        if (!u) return out();
        if (u.uid !== 'EkR92IGfg8QbwR3TPZ1a4qtvo5m1') {
          const get = async c => (await F.getDoc(F.doc(db, c, u.uid))).data();
          const [profile, ban, libBan] = await Promise.all([get('users'), get('banned'), get('libraryBans')]);
          if (!profile || ban?.deleted || ban?.disabled || libBan) return out();
          if (!u.emailVerified && u.providerData.some(p => p.providerId === 'password')) return out();
        }
        html.style.visibility = '';
      } catch { out(); }
    });
  } catch { out(); }
})();
