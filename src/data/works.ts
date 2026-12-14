import type { ImageMetadata } from "astro";

const images = import.meta.glob<ImageMetadata>(
    "/src/assets/images/works/*.{jpg,jpeg,png,webp,avif}",
    {
        eager: true,
        import: "default",
    }
);

const getImage = (fileName: string): ImageMetadata => {
    const image = images[`/src/assets/images/works/${fileName}`];

    if (!image) {
        throw new Error(`画像が見つかりません: ${fileName}`);
    }

    return image;
};

export type Work = {
    id: number;
    title: string;
    category: string;
    client?: string;
    role: string[];
    year: string;
    tech: string[];
    type: string;
    description: string;
    remarks?: string;
    image: ImageMetadata;
    url: string;
    repositoryUrl?: string
};

export const works: Work[] = [
    {
        id: 1,
        title: "MERIT OSOLO",
        category: "WEB SITE",
        client: "花王株式会社",
        role: ["コーディング"],
        year: "2025/07",
        tech: ["HTML", "SCSS", "JavaScript"],
        type: "client works",
        description:
            "花王株式会社「メリット osolo」のWebサイトのコーディングを担当しました。\nデザインカンプをもとに、レスポンシブレイアウトやJavaScriptを用いたアニメーションを実装。\n細部のデザイン再現や画面サイズに応じたレイアウト調整に配慮しました。",
        remarks: "",
        image: getImage("img_osolo.webp"),
        url: "https://www.kao.co.jp/merit/osolo/",
    },
    {
        id: 2,
        title: "2026 PORTFOLIO",
        category: "WEB SITE",
        role: ["コーディング", "デザイン"],
        year: "2026/07",
        tech: ["Astro", "React", "SCSS", "TypeScript", "GSAP", "Three.js", "React Three Fiber"],
        type: "personal works",
        description:
            "自身の制作実績やスキルを紹介するポートフォリオサイトです。\nAstroをベースに、ReactによるインタラクティブなUI、TypeScriptによるデータ管理、GSAPによるアニメーションを実装しました。\nメインビジュアルにはThree.js・React Three Fiberを採用し、マウスの動きに反応する3Dオブジェクトを制作。コンポーネントの再利用性や保守性、アクセシビリティにも配慮しながら、デザインから実装まで一貫して行いました。",
        image: getImage("img_portfolio.png"),
        url: "https://gaff0ireton.github.io/portfolio/",
        repositoryUrl: "https://github.com/gaff0ireton/portfolio",
    },
    {
        id: 3,
        title: "ロートデジアイ",
        category: "WEB SITE",
        client: "ロート製薬",
        role: ["コーディング"],
        year: "2025/07",
        tech: ["HTML", "SCSS", "JavaScript"],
        type: "client works",
        description:
            "ロート製薬「ロートデジアイ」のWebサイトのコーディングを担当しました。\nHTML・SCSS・JavaScriptを用いたレスポンシブ対応およびアニメーションを実装。製品情報の視認性を意識しながら、デザインの再現と動きのある表現に取り組みました。",
        image: getImage("img_digieye.png"),
        url: "https://jp.rohto.com/digieye/",
    },
    {
        id: 4,
        title: "git-app",
        category: "WEB APP",
        role: ["コーディング", "デザイン"],
        year: "2026/10",
        tech: ["Astro", "React", "SCSS", "TypeScript"],
        type: "personal works",
        description:
            "Gitコマンドを効率的に検索・参照するために制作したWebアプリケーションです。\nキーワード検索やカテゴリによる絞り込み、コマンドの編集機能を実装しました。\nReactの状態管理やコンポーネント間のデータ受け渡し、TypeScriptによる型定義を活用し、機能の拡張性とコードの保守性を意識して設計しました。",
        image: getImage("img_git-app.png"),
        url: "https://gaff0ireton.github.io/git-app/",
        repositoryUrl: "https://github.com/gaff0ireton/git-app",
    },
    {
        id: 5,
        title: "1965 ダイバー",
        category: "WEB SITE",
        client: "セイコーウォッチ",
        role: ["コーディング"],
        year: "2025/09",
        tech: ["HTML", "SCSS", "JavaScript"],
        type: "client works",
        description:
            "セイコーウォッチ「1965 ダイバー」のコーディングを担当しました。\nレスポンシブ対応など。",
        image: getImage("img_60th_vote.png"),
        url: "https://www.seikowatches.com/jp-ja/products/prospex/special/60th_vote/",
    },
    {
        id: 6,
        title: "氣志團万博2025 推し活応援部",
        category: "WEB SITE",
        client: "エプソン",
        role: ["コーディング"],
        year: "2025/09",
        tech: ["HTML", "SCSS", "JavaScript"],
        type: "client works",
        description:
            "エプソン「氣志團万博2025 推し活応援部」のコーディングを担当しました。\nレスポンシブ対応、アニメーション実装、スライダー実装など。",
        image: getImage("img_kbpk2025.png"),
        url: "https://www.epson.jp/ec/event/kbpk2025/",
    },
    {
        id: 7,
        title: "第二回和漢川柳コンテスト",
        category: "WEB SITE",
        client: "ロート製薬",
        role: ["コーディング"],
        year: "2025/10",
        tech: ["HTML", "SCSS", "JavaScript"],
        type: "client works",
        description:
            "ロート製薬「第二回和漢川柳コンテスト」のコーディングを担当しました。レスポンシブ対応など。",
        image: getImage("img_wakansen.png"),
        url: "https://jp.rohto.com/wakansen/senryu/",
    },
    {
        id: 8,
        title: "is Coffee",
        category: "WEB SITE",
        role: ["コーディング", "デザイン"],
        year: "2026/11",
        tech: ["HTML", "CSS", "JavaScript"],
        type: "personal works",
        description:
            "職業訓練校でのチーム制作課題として、架空のカフェのWebサイトを制作しました。\nユーザー体験を意識したデザインに加え、商品一覧の絞り込みや並べ替え、カート機能など、ECサイトを想定した機能を実装しました。\nチームでの制作を通じて、メンバー間での情報共有や役割分担を意識しながら開発に取り組みました。",
        image: getImage("img_is-coffee.webp"),
        url: "https://is-coffee.vercel.app/",
        repositoryUrl: "https://github.com/gaff0ireton/is-coffee",
    },
    {
        id: 9,
        title: "diary-site",
        category: "WEB SITE",
        role: ["コーディング", "デザイン"],
        year: "2026/08",
        tech: ["Astro", "SCSS", "JavaScript"],
        type: "personal works",
        description:
            "職業訓練校の課題として制作した、夏休みの日々の出来事を記録する日記サイトです。\nAstroを用いて日記のデータと表示部分を分離し、コンポーネントの再利用によって記事の追加や更新がしやすい構成にしました。\nIntersection Observer APIを活用したスクロールアニメーションや、アンカーリンクによるページ内移動を実装し、楽しみながら閲覧できるサイトを目指しました。",
        image: getImage("img_diary.webp"),
        url: "https://gaff0ireton.github.io/summer_vacation/",
        repositoryUrl: "https://github.com/gaff0ireton/summer_vacation"
    },
    {
        id: 10,
        title: "Cafe Campanula",
        category: "WEB SITE",
        role: ["コーディング", "デザイン"],
        year: "2026/08",
        tech: ["HTML", "SCSS", "JavaScript"],
        type: "personal works",
        description:
            "サメをテーマとした架空のカフェのWebサイトです。\n店舗のコンセプトに合わせたビジュアルデザインからコーディングまで一貫して行いました。\nSVGを用いたローディング演出やドロワーメニュー、Swiperを利用したスライダーなどを取り入れ、店舗の世界観を楽しめるインタラクティブなサイトを目指しました。",
        image: getImage("img_cafe-campanula.png"),
        url: "https://gaff0ireton.github.io/Cafe-Campanula/",
        repositoryUrl: "https://github.com/gaff0ireton/Cafe-Campanula"
    },
];