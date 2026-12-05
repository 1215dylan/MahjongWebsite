document.addEventListener("DOMContentLoaded", function () {
  // 圖片資料夾
  // 如果圖片直接放在 HTML 旁邊，改成：
  // const IMAGE_FOLDER = "";
  const IMAGE_FOLDER = "../images/";

  const popup = document.querySelector("#suit-popup");

  const detailPopup = document.querySelector("#tile-detail-popup");
  const detailTitle = document.querySelector("#tile-detail-title");
  const detailImage = document.querySelector("#tile-detail-image");
  const detailDescription = document.querySelector("#tile-detail-description");
  const canShowDetail = Boolean(
    detailPopup &&
    detailTitle &&
    detailImage &&
    detailDescription &&
    document.querySelector("#tile-patterns"),
  );

  const popupTitle = popup?.querySelector("#popup-title");
  const popupDescription = popup?.querySelector("#popup-description");
  const popupTiles = popup?.querySelector("#popup-tiles");

  // 建立一到九的圖片資料
  function createNumberTiles(suitName) {
    const numbers = [
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
    ];

    const descriptions = {
      Dot: [
        "One Dot has one large circular design. The smaller rings inside it are decorative: together, they represent one dot.",

        "Two Dots has two separate circular designs. Count the circles to recognize its number.",

        "Three Dots has three circular designs. It can form a sequence with One and Two Dots, for example.",

        "Four Dots has four circular designs. It belongs to the same suit as the other Dot tiles, regardless of their colors.",

        "Five Dots has five circular designs. Two identical Five Dots make a pair, while three make a triplet.",

        "Six Dots has six circular designs. It can form a sequence with Four and Five Dots.",

        "Seven Dots has seven circular designs. It can form a sequence with Five and Six Dots.",

        "Eight Dots has eight circular designs. Seven, Eight, and Nine Dots form a sequence.",

        "Nine Dots has nine circular designs and is the highest number in this suit. It can form a sequence with Seven and Eight Dots.",
      ],

      Bamboo: [
        "One Bamboo is often illustrated as a bird. Despite its unusual appearance, it belongs to the numbered Bamboo suit.",

        "Two Bamboo shows two bamboo marks. Together with One and Three Bamboo, it can form a sequence.",

        "Three Bamboo shows three bamboo marks. Count the marks to distinguish it from the other Bamboo tiles.",

        "Four Bamboo shows four bamboo marks. It can form a sequence with Two and Three Bamboo.",

        "Five Bamboo shows five bamboo marks. It can form a sequence with Four and Six Bamboo.",

        "Six Bamboo shows six bamboo marks. It can form a sequence with Four and Five Bamboo.",

        "Seven Bamboo shows seven bamboo marks. It can form a sequence with Five and Six Bamboo.",

        "Eight Bamboo shows eight bamboo marks. It can form a sequence with Seven and Nine Bamboo.",

        "Nine Bamboo shows nine bamboo marks and is the highest number in this suit. Seven, Eight, and Nine Bamboo form a sequence.",
      ],

      Character: [
        "One Character displays 一 above 萬. The top character means one, while 萬 identifies the Characters suit.",

        "Two Characters displays 二 above 萬. The two horizontal strokes of 二 represent the number two.",

        "Three Characters displays 三 above 萬. The three horizontal strokes of 三 represent the number three.",

        "Four Characters displays 四 above 萬. Learn the shape of 四 to recognize the number four.",

        "Five Characters displays 五 above 萬. It can form a sequence with Four and Six Characters.",

        "Six Characters displays 六 above 萬. The top character identifies its number; the lower character identifies its suit.",

        "Seven Characters displays 七 above 萬. It can form a sequence with Five and Six Characters.",

        "Eight Characters displays 八 above 萬. The two spreading strokes of 八 represent the number eight.",

        "Nine Characters displays 九 above 萬. It is the highest number in this suit and can form a sequence with Seven and Eight Characters.",
      ],
    };

    const tiles = [];

    numbers.forEach(function (number, index) {
      // 名稱使用自然的英文單複數
      let displaySuit = suitName;

      if (suitName !== "Bamboo" && index > 0) {
        displaySuit = suitName + "s";
      }

      tiles.push({
        // 圖片檔名保持單數，例如 Four Character.png
        src: `${IMAGE_FOLDER}${number} ${suitName}.png`,

        // 顯示名稱，例如 Four Characters
        alt: `${number} ${displaySuit}`,

        // 單張牌的介紹
        description: descriptions[suitName][index],
      });
    });

    return tiles;
  }

  // 四個牌種的介紹與圖片
  const suitData = {
    dots: {
      title: "Dots — 筒子",

      description:
        "Dots are numbered from one to nine. Count the circles to identify each tile.",

      // One Dot.png 到 Nine Dot.png
      tiles: createNumberTiles("Dot"),
    },

    bamboo: {
      title: "Bamboo — 條子",

      description:
        "Bamboo tiles are numbered from one to nine. One Bamboo is often illustrated as a bird.",

      // One Bamboo.png 到 Nine Bamboo.png
      tiles: createNumberTiles("Bamboo"),
    },

    characters: {
      title: "Characters — 萬子",

      description:
        "Characters are numbered from one to nine. Read the Chinese numeral above 萬 to identify each tile.",

      // One Character.png 到 Nine Character.png
      tiles: createNumberTiles("Character"),
    },

    bonus: {
      title: "Bonus Tiles — 花牌",

      description:
        "Explore four Seasons and four Flowers. Click a tile to learn more. Reveal bonus tiles beside your hand and draw replacements; they do not count toward your regular playing hand.",

      tiles: [
        {
          src: `${IMAGE_FOLDER}Spring.png`,
          alt: "Spring — 春",
          description:
            "Spring is one of the four Season tiles. Reveal it beside your hand and draw a replacement tile.",
        },
        {
          src: `${IMAGE_FOLDER}Summer.png`,
          alt: "Summer — 夏",
          description:
            "Summer is one of the four Season tiles. Reveal it beside your hand and draw a replacement tile.",
        },
        {
          src: `${IMAGE_FOLDER}Fall.png`,
          alt: "Fall — 秋",
          description:
            "Fall, also called Autumn, is one of the four Season tiles. Reveal it beside your hand and draw a replacement tile.",
        },
        {
          src: `${IMAGE_FOLDER}Winter.png`,
          alt: "Winter — 冬",
          description:
            "Winter is one of the four Season tiles. Reveal it beside your hand and draw a replacement tile.",
        },
        {
          src: `${IMAGE_FOLDER}Spring-plant.png`,
          alt: "Spring Flower",
          description:
            "This is the spring plant design in this set. Like the other Flower tiles, it is revealed beside your hand and replaced.",
        },
        {
          src: `${IMAGE_FOLDER}Summer-plant.png`,
          alt: "Summer Flower",
          description:
            "This is the summer plant design in this set. Like the other Flower tiles, it is revealed beside your hand and replaced.",
        },
        {
          src: `${IMAGE_FOLDER}Fall-plant.png`,
          alt: "Fall Flower",
          description:
            "This is the fall plant design in this set. Like the other Flower tiles, it is revealed beside your hand and replaced.",
        },
        {
          src: `${IMAGE_FOLDER}Winter-plant.png`,
          alt: "Winter Flower",
          description:
            "This is the winter plant design in this set. Like the other Flower tiles, it is revealed beside your hand and replaced.",
        },
      ],
    },

    honors: {
      title: "Honors — 字牌",

      description:
        "Honors include four winds and three dragons. They can form pairs, triplets, and Gongs (槓子), but cannot form numbered sequences. The four winds of honor tiles: East, South, West, and North. The three dragons of honor tiles: Red, Green, and White.",

      tiles: [
        {
          src: `${IMAGE_FOLDER}East.png`,

          alt: "East Wind — 東風",

          description:
            "East Wind displays the Chinese character 東. It is one of the four wind tiles. Match it with other East Winds to form a pair, triplet, or Gong.",
        },

        {
          src: `${IMAGE_FOLDER}South.png`,

          alt: "South Wind — 南風",

          description:
            "South Wind displays the Chinese character 南. It is a separate tile from the other winds, so it matches only other South Winds.",
        },

        {
          src: `${IMAGE_FOLDER}West.png`,

          alt: "West Wind — 西風",

          description:
            "West Wind displays the Chinese character 西. Learn its shape to distinguish it from East, South, and North. Different winds cannot form a sequence.",
        },

        {
          src: `${IMAGE_FOLDER}North.png`,

          alt: "North Wind — 北風",

          description:
            "North Wind displays the Chinese character 北. Like the other winds, it has no numbered rank. Matching North Winds can form a pair, triplet, or Gong.",
        },

        {
          src: `${IMAGE_FOLDER}Red.png`,

          alt: "Red Dragon — 紅中",

          description:
            "Red Dragon is usually marked with the red Chinese character 中. It is an honor tile, even though its design shows a character rather than a dragon.",
        },

        {
          src: `${IMAGE_FOLDER}Green.png`,

          alt: "Green Dragon — 青發",

          description:
            "Green Dragon is usually marked with the green Chinese character 發. It matches other Green Dragons, but cannot form a sequence with the Red and White Dragons.",
        },

        {
          src: `${IMAGE_FOLDER}White.png`,

          alt: "White Dragon — 白板",

          description:
            "White Dragon is often blank or marked with a border. Its empty-looking face is intentional: it is a named honor tile, not a missing image.",
        },
      ],
    },
  };

  function showTilePatterns(suit, selectedTile) {
    const container = document.querySelector("#tile-patterns");

    const tiles = suitData[suit].tiles;
    const index = tiles.indexOf(selectedTile);

    // 清除上一張牌的組合
    container.replaceChildren();

    // 花牌不顯示順子、刻子、對子或槓子
    if (suit === "bonus") {
      const message = document.createElement("p");

      message.textContent =
        "Bonus tiles do not form sequences, triplets, pairs, or Gongs. Reveal them beside your hand and draw replacement tiles.";

      container.appendChild(message);
      return;
    }

    // 加入小標題
    function addHeading(text) {
      const heading = document.createElement("h3");

      heading.textContent = text;
      container.appendChild(heading);
    }

    // 加入一組牌的圖片
    function addPatternRow(group) {
      const row = document.createElement("div");

      row.classList.add("pattern-row");
      if (group.length === 4) row.classList.add("pattern-row-gong");

      group.forEach(function (tile) {
        const image = document.createElement("img");

        image.src = tile.src;
        image.alt = tile.alt;

        row.appendChild(image);
      });

      container.appendChild(row);
    }

    // 順子
    addHeading("Possible Sequences");

    if (suit === "honors") {
      const message = document.createElement("p");

      message.textContent = "Wind and dragon tiles cannot form sequences.";

      container.appendChild(message);
    } else {
      const firstStart = Math.max(0, index - 2);
      const lastStart = Math.min(index, tiles.length - 3);

      for (let start = firstStart; start <= lastStart; start++) {
        addPatternRow([tiles[start], tiles[start + 1], tiles[start + 2]]);
      }
    }

    // 刻子
    addHeading("Possible Triplet");

    addPatternRow([selectedTile, selectedTile, selectedTile]);

    // 對子與槓子：保留原有順子、刻子的排列順序
    addHeading("Possible Pair");
    addPatternRow([selectedTile, selectedTile]);

    addHeading("Possible Gong");
    addPatternRow([selectedTile, selectedTile, selectedTile, selectedTile]);
  }

  // 開啟指定牌種的介紹
  function openSuitPopup(suit) {
    const information = suitData[suit];

    if (
      !information ||
      !popup ||
      !popupTitle ||
      !popupDescription ||
      !popupTiles
    ) {
      return;
    }

    // 更新文字
    popupTitle.textContent = information.title;
    popupDescription.textContent = information.description;

    // 移除上一個牌種的圖片
    popupTiles.replaceChildren();

    // 加入目前牌種的每張圖片
    information.tiles.forEach(function (tile) {
      // 每張牌都變成可以點擊的按鈕
      const card = document.createElement(canShowDetail ? "button" : "div");

      if (canShowDetail) card.type = "button";
      card.classList.add("tile-card");
      if (canShowDetail)
        card.setAttribute("aria-label", `Read about ${tile.alt}`);

      // 圖片
      const image = document.createElement("img");

      image.src = tile.src;
      image.alt = "";
      image.classList.add("tile-image");

      // 圖片下方的名稱
      const name = document.createElement("span");

      name.textContent = tile.alt;
      name.classList.add("tile-name");

      card.append(image, name);

      // 點擊後開啟單張牌的介紹
      if (canShowDetail)
        card.addEventListener("click", function () {
          detailTitle.textContent = tile.alt;

          detailImage.src = tile.src;
          detailImage.alt = tile.alt;
          detailImage.hidden = false;

          detailDescription.textContent = tile.description || "";

          showTilePatterns(suit, tile);

          if (!detailPopup.open) {
            detailPopup.showModal();
            detailPopup.scrollTop = 0;
          }
        });

      popupTiles.appendChild(card);
    });

    // 每次開啟都從視窗頂部開始
    // 顯示視窗
    if (!popup.open) {
      popup.showModal();
    }
    popup.scrollTop = 0;

    // 暫停背景頁面捲動
    document.body.classList.add("popup-open");
  }

  // 點擊牌種按鈕
  document.querySelectorAll("[data-suit]").forEach(function (button) {
    button.addEventListener("click", function () {
      openSuitPopup(button.dataset.suit);
    });
  });

  // 原生 <form method="dialog"> 處理關閉按鈕；Esc 由瀏覽器處理。
  // 每個 dialog 只註冊一次背景點擊監聽器。
  [popup, detailPopup].forEach(function (dialog) {
    if (!dialog) return;
    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;

      const bounds = dialog.getBoundingClientRect();
      const clickedOutside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

      if (clickedOutside) dialog.close();
    });

    dialog.addEventListener("close", function () {
      // 第一層關閉時，若第二層仍開啟也一併關閉。
      if (dialog === popup && !popup.open && detailPopup?.open) {
        detailPopup.close();
      }
      // 只在兩個視窗都關閉後恢復背景捲動。
      document.body.classList.toggle(
        "popup-open",
        Boolean(popup?.open || detailPopup?.open),
      );
    });
  });
});
