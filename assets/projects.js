// Project showcase (site "Work" section + CV). Media lives in site/media/.
(function () {
  const M = "media/";
  const media = {
    mind: [
      { v: M + "mind/l06-cut.mp4", p: M + "mind/l06-poster.jpg", full: M + "mind/l06-full.mp4" },
      { i: M + "mind/l06-thumb.jpg" }, { i: M + "mind/l06-still.jpg" }
    ],
    re: [
      { v: M + "re/re1.mp4", p: M + "re/re1.jpg", tall: true },
      { v: M + "re/re2.mp4", p: M + "re/re2.jpg", tall: true },
      { v: M + "re/re3.mp4", p: M + "re/re3.jpg", tall: true }
    ],
    bloom: [
      { v: M + "bloom/bloom3.mp4", p: M + "bloom/bloom3.jpg" },
      { v: M + "bloom/bloom1.mp4", p: M + "bloom/bloom1.jpg" },
      { v: M + "bloom/bloom2.mp4", p: M + "bloom/bloom2.jpg" }
    ],
    game: [
      { v: M + "game/village.mp4#t=4", p: M + "game/art1.jpg", full2: M + "game/village.mp4" },
      { i: M + "game/art2.jpg" }, { i: M + "game/art3.jpg" },
      { i: M + "game/art4.jpg", wide: true }, { i: M + "game/art5.jpg", full: true }
    ],
    guns: [
      { v: M + "guns/guns-cut.mp4", p: M + "guns/still3.jpg", full: M + "guns/guns-full.mp4" },
      { i: M + "guns/still4.jpg" }, { i: M + "guns/still5.jpg" }, { i: M + "guns/still2.jpg" }
    ],
    bomera: [
      { v: M + "bomera/lesson3-youtube.mp4", p: M + "bomera/lesson3-youtube.jpg", full: M + "bomera/lesson3-youtube.mp4" },
      { v: M + "bomera/lesson3-social.mp4", p: M + "bomera/lesson3-social.jpg", full: M + "bomera/lesson3-social.mp4" }
    ]
  };
  const en = [
    { id: "mind", t: "Mindstellation", tag: "Own channel · AI + 3D animation", link: "youtube", cta: "Watch on YouTube",
      p: "Animated psychology case files, made end to end on an AI pipeline I built: Claude Code, ElevenLabs narration, Three.js / HyperFrames 3D animation and Blender. Shorts are published with SEO on YouTube, TikTok, Facebook and Instagram. Below: the latest long episode, \"He Should Be Dead\", made in the channel's new 3D style, and its thumbnail." },
    { id: "re", t: "Real-estate reels", tag: "Freelance · 9:16 reels & ads",
      p: "Vertical property reels and ads: aerial reveals, plot outlines, price and handover call-outs, and interior walk-throughs cut to keep thumbs still." },
    { id: "bloom", t: "Bloom Co.", tag: "Clothing brand · 272 followers", link: "bloom", cta: "Facebook page",
      p: "I made everything on the brand's page: product films, showroom scenes, logo animation and every video posted." },
    { id: "game", t: "The Last Winter", tag: "Art Director · unreleased · Unreal Engine · small team",
      p: "I'm the Art Director of The Last Winter, an unreleased game built in Unreal Engine with a small team. I set the look: a snowed-in colonial village at night, house-by-house lighting (every window tells a story), and the cloud and moon passes. Below: a fly-through and art-direction boards." },
    { id: "guns", t: "Guns of Duty", tag: "Gaming montage · edit", cta: "Play the full edit",
      p: "A cinematic WW2 gaming montage cut from existing game footage: pacing, impact cuts, colour and sound for a 2-minute adrenaline ride. Here is a 21-second highlight." },
    { id: "bomera", t: "Bomera Sales", tag: "SaaS brand · CRM for sales & hiring", link: "bomera", cta: "Facebook page",
      p: "Everything on the page, including posts and videos, for a bilingual Arabic/English CRM startup. Below: a product lesson video in its YouTube and social cuts." }
  ];
  const ar = [
    { id: "mind", t: "Mindstellation", tag: "قناتي · ذكاء اصطناعي + أنيميشن 3D", link: "youtube", cta: "اتفرج على يوتيوب",
      p: "ملفات قضايا علم نفس بالأنيميشن، معمولة من الأول للآخر على بايبلاين AI أنا اللي بنيته: Claude Code، صوت ElevenLabs، أنيميشن 3D بـ Three.js و HyperFrames، و Blender. والـ Shorts بتتنشر مع SEO على يوتيوب وتيك توك وفيسبوك وإنستجرام. تحت: آخر حلقة طويلة \"He Should Be Dead\" بالستايل الـ 3D الجديد للقناة، والثَمبنيل بتاعها." },
    { id: "re", t: "ريلز عقارات", tag: "فريلانس · ريلز وإعلانات طولية",
      p: "ريلز وإعلانات عقارات طولية: لقطات جوية، تحديد الأرض، السعر وميعاد التسليم، وجولات جوه الوحدة، متقطعة بإيقاع يوقف السكرول." },
    { id: "bloom", t: "Bloom Co.", tag: "براند ملابس · ٢٧٢ متابع", link: "bloom", cta: "صفحة فيسبوك",
      p: "عملت كل حاجة على صفحة البراند: أفلام المنتجات، مشاهد الشوروم، أنيميشن اللوجو، وكل الفيديوهات اللي اتنشرت." },
    { id: "game", t: "The Last Winter", tag: "Art Director · لسه منزلتش · Unreal Engine · تيم صغير",
      p: "أنا الـ Art Director للعبة The Last Winter، لعبة لسه منزلتش بتتعمل بـ Unreal Engine مع تيم صغير. أنا اللي بحدد شكلها: قرية مستعمرة قديمة غرقانة في التلج بالليل، وإضاءة كل بيت لوحده (كل شباك بيحكي حكاية)، وشغل السحاب والقمر. تحت: جولة طيران ولوحات الإخراج الفني." },
    { id: "guns", t: "Guns of Duty", tag: "مونتاج جيمنج", cta: "شغّل المونتاج كامل",
      p: "مونتاج سينمائي عن الحرب العالمية التانية متقطع من لقطات ألعاب موجودة: إيقاع وقطعات قوية وألوان وصوت لرحلة أدرينالين مدتها دقيقتين. هنا هايلايت ٢١ ثانية." },
    { id: "bomera", t: "Bomera Sales", tag: "براند SaaS · CRM للمبيعات والتوظيف", link: "bomera", cta: "صفحة فيسبوك",
      p: "كل حاجة على الصفحة، بوستات وفيديوهات، لشركة ناشئة بتعمل CRM بالعربي والإنجليزي. تحت: فيديو درس للمنتج بنسخة يوتيوب ونسخة السوشيال." }
  ];
  window.CONTENT.media = media;
  window.CONTENT.en.projects = en;
  window.CONTENT.ar.projects = ar;
})();
