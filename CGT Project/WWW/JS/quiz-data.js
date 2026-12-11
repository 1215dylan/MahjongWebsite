// Editable question bank. The correct answer is stored by label, not position.
// Sources refer to lessons in this website; the AI training dataset is not used.
const MAHJONG_QUIZ_BANK = {
  "tiles": [
    {
      "id": "dot-1",
      "prompt": "Which tile is shown?",
      "options": [
        "One Dot",
        "Two Dots",
        "Three Dots",
        "Four Dots"
      ],
      "answer": "One Dot",
      "explanation": "One Dot (一筒) belongs to the Dots suit. Its rank is 1.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "One Dot.png",
          "alt": "One large circular design with decorative rings"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-2",
      "prompt": "Which tile is shown?",
      "options": [
        "Two Dots",
        "Three Dots",
        "Four Dots",
        "Five Dots"
      ],
      "answer": "Two Dots",
      "explanation": "Two Dots (二筒) belongs to the Dots suit. Its rank is 2.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Two Dot.png",
          "alt": "2 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-3",
      "prompt": "Which tile is shown?",
      "options": [
        "Three Dots",
        "Four Dots",
        "Five Dots",
        "Six Dots"
      ],
      "answer": "Three Dots",
      "explanation": "Three Dots (三筒) belongs to the Dots suit. Its rank is 3.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Three Dot.png",
          "alt": "3 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-4",
      "prompt": "Which tile is shown?",
      "options": [
        "Four Dots",
        "Five Dots",
        "Six Dots",
        "Seven Dots"
      ],
      "answer": "Four Dots",
      "explanation": "Four Dots (四筒) belongs to the Dots suit. Its rank is 4.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Four Dot.png",
          "alt": "4 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-5",
      "prompt": "Which tile is shown?",
      "options": [
        "Five Dots",
        "Six Dots",
        "Seven Dots",
        "Eight Dots"
      ],
      "answer": "Five Dots",
      "explanation": "Five Dots (五筒) belongs to the Dots suit. Its rank is 5.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Five Dot.png",
          "alt": "5 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-6",
      "prompt": "Which tile is shown?",
      "options": [
        "Six Dots",
        "Seven Dots",
        "Eight Dots",
        "Nine Dots"
      ],
      "answer": "Six Dots",
      "explanation": "Six Dots (六筒) belongs to the Dots suit. Its rank is 6.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Six Dot.png",
          "alt": "6 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-7",
      "prompt": "Which tile is shown?",
      "options": [
        "Seven Dots",
        "Eight Dots",
        "Nine Dots",
        "One Dot"
      ],
      "answer": "Seven Dots",
      "explanation": "Seven Dots (七筒) belongs to the Dots suit. Its rank is 7.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Seven Dot.png",
          "alt": "7 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-8",
      "prompt": "Which tile is shown?",
      "options": [
        "Eight Dots",
        "Nine Dots",
        "One Dot",
        "Two Dots"
      ],
      "answer": "Eight Dots",
      "explanation": "Eight Dots (八筒) belongs to the Dots suit. Its rank is 8.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Eight Dot.png",
          "alt": "8 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "dot-9",
      "prompt": "Which tile is shown?",
      "options": [
        "Nine Dots",
        "One Dot",
        "Two Dots",
        "Three Dots"
      ],
      "answer": "Nine Dots",
      "explanation": "Nine Dots (九筒) belongs to the Dots suit. Its rank is 9.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Nine Dot.png",
          "alt": "9 separate circle designs"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-1",
      "prompt": "Which tile is shown?",
      "options": [
        "One Bamboo",
        "Two Bamboo",
        "Three Bamboo",
        "Four Bamboo"
      ],
      "answer": "One Bamboo",
      "explanation": "One Bamboo (一條) belongs to the Bamboo suit. Its rank is 1.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "One Bamboo.png",
          "alt": "A bird illustration"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-2",
      "prompt": "Which tile is shown?",
      "options": [
        "Two Bamboo",
        "Three Bamboo",
        "Four Bamboo",
        "Five Bamboo"
      ],
      "answer": "Two Bamboo",
      "explanation": "Two Bamboo (二條) belongs to the Bamboo suit. Its rank is 2.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Two Bamboo.png",
          "alt": "2 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-3",
      "prompt": "Which tile is shown?",
      "options": [
        "Three Bamboo",
        "Four Bamboo",
        "Five Bamboo",
        "Six Bamboo"
      ],
      "answer": "Three Bamboo",
      "explanation": "Three Bamboo (三條) belongs to the Bamboo suit. Its rank is 3.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Three Bamboo.png",
          "alt": "3 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-4",
      "prompt": "Which tile is shown?",
      "options": [
        "Four Bamboo",
        "Five Bamboo",
        "Six Bamboo",
        "Seven Bamboo"
      ],
      "answer": "Four Bamboo",
      "explanation": "Four Bamboo (四條) belongs to the Bamboo suit. Its rank is 4.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Four Bamboo.png",
          "alt": "4 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-5",
      "prompt": "Which tile is shown?",
      "options": [
        "Five Bamboo",
        "Six Bamboo",
        "Seven Bamboo",
        "Eight Bamboo"
      ],
      "answer": "Five Bamboo",
      "explanation": "Five Bamboo (五條) belongs to the Bamboo suit. Its rank is 5.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Five Bamboo.png",
          "alt": "5 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-6",
      "prompt": "Which tile is shown?",
      "options": [
        "Six Bamboo",
        "Seven Bamboo",
        "Eight Bamboo",
        "Nine Bamboo"
      ],
      "answer": "Six Bamboo",
      "explanation": "Six Bamboo (六條) belongs to the Bamboo suit. Its rank is 6.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Six Bamboo.png",
          "alt": "6 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-7",
      "prompt": "Which tile is shown?",
      "options": [
        "Seven Bamboo",
        "Eight Bamboo",
        "Nine Bamboo",
        "One Bamboo"
      ],
      "answer": "Seven Bamboo",
      "explanation": "Seven Bamboo (七條) belongs to the Bamboo suit. Its rank is 7.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Seven Bamboo.png",
          "alt": "7 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-8",
      "prompt": "Which tile is shown?",
      "options": [
        "Eight Bamboo",
        "Nine Bamboo",
        "One Bamboo",
        "Two Bamboo"
      ],
      "answer": "Eight Bamboo",
      "explanation": "Eight Bamboo (八條) belongs to the Bamboo suit. Its rank is 8.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Eight Bamboo.png",
          "alt": "8 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "bamboo-9",
      "prompt": "Which tile is shown?",
      "options": [
        "Nine Bamboo",
        "One Bamboo",
        "Two Bamboo",
        "Three Bamboo"
      ],
      "answer": "Nine Bamboo",
      "explanation": "Nine Bamboo (九條) belongs to the Bamboo suit. Its rank is 9.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Nine Bamboo.png",
          "alt": "9 bamboo marks"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-1",
      "prompt": "Which tile is shown?",
      "options": [
        "One Character",
        "Two Characters",
        "Three Characters",
        "Four Characters"
      ],
      "answer": "One Character",
      "explanation": "One Character (一萬) belongs to the Characters suit. Its rank is 1.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "One Character.png",
          "alt": "The character 一 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-2",
      "prompt": "Which tile is shown?",
      "options": [
        "Two Characters",
        "Three Characters",
        "Four Characters",
        "Five Characters"
      ],
      "answer": "Two Characters",
      "explanation": "Two Characters (二萬) belongs to the Characters suit. Its rank is 2.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Two Character.png",
          "alt": "The character 二 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-3",
      "prompt": "Which tile is shown?",
      "options": [
        "Three Characters",
        "Four Characters",
        "Five Characters",
        "Six Characters"
      ],
      "answer": "Three Characters",
      "explanation": "Three Characters (三萬) belongs to the Characters suit. Its rank is 3.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Three Character.png",
          "alt": "The character 三 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-4",
      "prompt": "Which tile is shown?",
      "options": [
        "Four Characters",
        "Five Characters",
        "Six Characters",
        "Seven Characters"
      ],
      "answer": "Four Characters",
      "explanation": "Four Characters (四萬) belongs to the Characters suit. Its rank is 4.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Four Character.png",
          "alt": "The character 四 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-5",
      "prompt": "Which tile is shown?",
      "options": [
        "Five Characters",
        "Six Characters",
        "Seven Characters",
        "Eight Characters"
      ],
      "answer": "Five Characters",
      "explanation": "Five Characters (五萬) belongs to the Characters suit. Its rank is 5.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Five Character.png",
          "alt": "The character 五 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-6",
      "prompt": "Which tile is shown?",
      "options": [
        "Six Characters",
        "Seven Characters",
        "Eight Characters",
        "Nine Characters"
      ],
      "answer": "Six Characters",
      "explanation": "Six Characters (六萬) belongs to the Characters suit. Its rank is 6.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Six Character.png",
          "alt": "The character 六 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-7",
      "prompt": "Which tile is shown?",
      "options": [
        "Seven Characters",
        "Eight Characters",
        "Nine Characters",
        "One Character"
      ],
      "answer": "Seven Characters",
      "explanation": "Seven Characters (七萬) belongs to the Characters suit. Its rank is 7.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Seven Character.png",
          "alt": "The character 七 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-8",
      "prompt": "Which tile is shown?",
      "options": [
        "Eight Characters",
        "Nine Characters",
        "One Character",
        "Two Characters"
      ],
      "answer": "Eight Characters",
      "explanation": "Eight Characters (八萬) belongs to the Characters suit. Its rank is 8.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Eight Character.png",
          "alt": "The character 八 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "character-9",
      "prompt": "Which tile is shown?",
      "options": [
        "Nine Characters",
        "One Character",
        "Two Characters",
        "Three Characters"
      ],
      "answer": "Nine Characters",
      "explanation": "Nine Characters (九萬) belongs to the Characters suit. Its rank is 9.",
      "source": "Tiles: individual tile descriptions",
      "images": [
        {
          "file": "Nine Character.png",
          "alt": "The character 九 above 萬"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "east",
      "prompt": "Which honor tile is shown?",
      "options": [
        "East Wind",
        "South Wind",
        "West Wind",
        "North Wind"
      ],
      "answer": "East Wind",
      "explanation": "This is East Wind (東), one of the seven honor tile types.",
      "source": "Tiles: Honors",
      "images": [
        {
          "file": "East.png",
          "alt": "The character 東"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "south",
      "prompt": "Which honor tile is shown?",
      "options": [
        "South Wind",
        "West Wind",
        "North Wind",
        "Red Dragon"
      ],
      "answer": "South Wind",
      "explanation": "This is South Wind (南), one of the seven honor tile types.",
      "source": "Tiles: Honors",
      "images": [
        {
          "file": "South.png",
          "alt": "The character 南"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "west",
      "prompt": "Which honor tile is shown?",
      "options": [
        "West Wind",
        "North Wind",
        "Red Dragon",
        "Green Dragon"
      ],
      "answer": "West Wind",
      "explanation": "This is West Wind (西), one of the seven honor tile types.",
      "source": "Tiles: Honors",
      "images": [
        {
          "file": "West.png",
          "alt": "The character 西"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "north",
      "prompt": "Which honor tile is shown?",
      "options": [
        "North Wind",
        "Red Dragon",
        "Green Dragon",
        "White Dragon"
      ],
      "answer": "North Wind",
      "explanation": "This is North Wind (北), one of the seven honor tile types.",
      "source": "Tiles: Honors",
      "images": [
        {
          "file": "North.png",
          "alt": "The character 北"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "red",
      "prompt": "Which honor tile is shown?",
      "options": [
        "Red Dragon",
        "East Wind",
        "South Wind",
        "West Wind"
      ],
      "answer": "Red Dragon",
      "explanation": "This is Red Dragon (中), one of the seven honor tile types.",
      "source": "Tiles: Honors",
      "images": [
        {
          "file": "Red.png",
          "alt": "The character 中"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "green",
      "prompt": "Which honor tile is shown?",
      "options": [
        "Green Dragon",
        "South Wind",
        "West Wind",
        "North Wind"
      ],
      "answer": "Green Dragon",
      "explanation": "This is Green Dragon (發), one of the seven honor tile types.",
      "source": "Tiles: Honors",
      "images": [
        {
          "file": "Green.png",
          "alt": "The character 發"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "white",
      "prompt": "Which honor tile is shown?",
      "options": [
        "White Dragon",
        "West Wind",
        "North Wind",
        "Red Dragon"
      ],
      "answer": "White Dragon",
      "explanation": "This is White Dragon (白板), one of the seven honor tile types.",
      "source": "Tiles: Honors",
      "images": [
        {
          "file": "White.png",
          "alt": "A blank center surrounded by two black rectangular borders"
        }
      ],
      "kind": "recognition"
    },
    {
      "id": "sequence",
      "prompt": "What combination is shown?",
      "options": [
        "Sequence (順子)",
        "Triplet (刻子)",
        "Pair (對子)",
        "Gong (槓子)"
      ],
      "answer": "Sequence (順子)",
      "explanation": "Three consecutive numbers in one suit form a sequence.",
      "source": "Rules: Common Combinations",
      "images": [
        {
          "file": "Two Bamboo.png",
          "alt": "Two Bamboo"
        },
        {
          "file": "Three Bamboo.png",
          "alt": "Three Bamboo"
        },
        {
          "file": "Four Bamboo.png",
          "alt": "Four Bamboo"
        }
      ],
      "kind": "combination"
    },
    {
      "id": "triplet",
      "prompt": "What combination is shown?",
      "options": [
        "Triplet (刻子)",
        "Sequence (順子)",
        "Pair (對子)",
        "Gong (槓子)"
      ],
      "answer": "Triplet (刻子)",
      "explanation": "Three identical tiles form a triplet.",
      "source": "Rules: Common Combinations",
      "images": [
        {
          "file": "East.png",
          "alt": "East Wind"
        },
        {
          "file": "East.png",
          "alt": "East Wind"
        },
        {
          "file": "East.png",
          "alt": "East Wind"
        }
      ],
      "kind": "combination"
    },
    {
      "id": "pair",
      "prompt": "What combination is shown?",
      "options": [
        "Pair (對子)",
        "Sequence (順子)",
        "Triplet (刻子)",
        "Gong (槓子)"
      ],
      "answer": "Pair (對子)",
      "explanation": "Two identical tiles form a pair.",
      "source": "Rules: Common Combinations",
      "images": [
        {
          "file": "Red.png",
          "alt": "Red Dragon"
        },
        {
          "file": "Red.png",
          "alt": "Red Dragon"
        }
      ],
      "kind": "combination"
    },
    {
      "id": "gong",
      "prompt": "What combination is shown? Assume the group is declared as one set.",
      "options": [
        "Gong (槓子)",
        "Sequence (順子)",
        "Triplet (刻子)",
        "Pair (對子)"
      ],
      "answer": "Gong (槓子)",
      "explanation": "Four identical tiles declared as one set form a Gong.",
      "source": "Rules: Common Combinations",
      "images": [
        {
          "file": "Five Dot.png",
          "alt": "Five Dots"
        },
        {
          "file": "Five Dot.png",
          "alt": "Five Dots"
        },
        {
          "file": "Five Dot.png",
          "alt": "Five Dots"
        },
        {
          "file": "Five Dot.png",
          "alt": "Five Dots"
        }
      ],
      "kind": "combination"
    },
    {
      "id": "honor-sequence",
      "prompt": "Which group cannot form a sequence?",
      "options": [
        "East, South, West",
        "One, Two, Three Dots",
        "Three, Four, Five Bamboo",
        "Seven, Eight, Nine Characters"
      ],
      "answer": "East, South, West",
      "explanation": "Honor tiles have no numbered sequence.",
      "source": "Tiles: Honors; Rules: Common Combinations",
      "kind": "combination"
    },
    {
      "id": "bonus-count",
      "prompt": "How many bonus tiles are in a standard Taiwanese 144-tile set?",
      "options": [
        "Eight",
        "Four",
        "Seven",
        "Twelve"
      ],
      "answer": "Eight",
      "explanation": "There are four Flowers and four Seasons, eight in total.",
      "source": "Tiles: Bonus Tiles",
      "kind": "combination"
    }
  ],
  "rules": [
    {
      "id": "players",
      "prompt": "How many players sit at a standard table?",
      "options": [
        "Four",
        "Three",
        "Five",
        "Six"
      ],
      "answer": "Four",
      "explanation": "The four seats are East, South, West and North.",
      "source": "Rules: Game Setup"
    },
    {
      "id": "deal",
      "prompt": "How many playing tiles does a non-dealer receive initially?",
      "options": [
        "16",
        "13",
        "14",
        "17"
      ],
      "answer": "16",
      "explanation": "Taiwanese Mahjong begins with 16 playing tiles per non-dealer.",
      "source": "Rules: Game Setup"
    },
    {
      "id": "dealer",
      "prompt": "Who discards first?",
      "options": [
        "The dealer",
        "The North seat in every hand",
        "The player opposite the dealer",
        "The player with the most honors"
      ],
      "answer": "The dealer",
      "explanation": "The dealer begins with 17 playing tiles and discards first.",
      "source": "Rules: Game Setup"
    },
    {
      "id": "order",
      "prompt": "In normal play, which seat follows South?",
      "options": [
        "West",
        "East",
        "North",
        "South"
      ],
      "answer": "West",
      "explanation": "The normal order is East, South, West, North.",
      "source": "Rules: Game Setup"
    },
    {
      "id": "turn",
      "prompt": "After drawing an ordinary tile, you neither win nor declare another move. What do you do?",
      "options": [
        "Discard one tile",
        "Draw again",
        "Reveal your entire hand",
        "Pass without discarding"
      ],
      "answer": "Discard one tile",
      "explanation": "A normal turn ends with a discard if you do not win.",
      "source": "Rules: A Basic Turn"
    },
    {
      "id": "chi",
      "prompt": "The player on your left discards Four Bamboo. You hold Two and Three Bamboo. Which claim forms the shown sequence?",
      "options": [
        "Chi (吃)",
        "Pong (碰)",
        "Gong (槓子)",
        "No claim is possible"
      ],
      "answer": "Chi (吃)",
      "explanation": "Chi uses the previous player’s discard to complete a sequence in one suit.",
      "source": "Rules: Special Moves",
      "images": [
        {
          "file": "Two Bamboo.png",
          "alt": "Two Bamboo"
        },
        {
          "file": "Three Bamboo.png",
          "alt": "Three Bamboo"
        },
        {
          "file": "Four Bamboo.png",
          "alt": "Four Bamboo"
        }
      ]
    },
    {
      "id": "pong",
      "prompt": "You have two Five Dots. The player across from you discards Five Dots. Which claim forms a triplet?",
      "options": [
        "Pong (碰)",
        "Chi (吃)",
        "Gong (槓子)",
        "No claim is possible"
      ],
      "answer": "Pong (碰)",
      "explanation": "Pong can use any opponent’s discard to complete three identical tiles.",
      "source": "Rules: Special Moves",
      "images": [
        {
          "file": "Five Dot.png",
          "alt": "Five Dots"
        },
        {
          "file": "Five Dot.png",
          "alt": "Five Dots"
        },
        {
          "file": "Five Dot.png",
          "alt": "Five Dots"
        }
      ]
    },
    {
      "id": "replacement",
      "prompt": "After declaring a Gong, what must happen before an ordinary discard?",
      "options": [
        "Draw a replacement tile",
        "Draw two normal tiles",
        "Return one tile to the wall",
        "Pass the turn without drawing"
      ],
      "answer": "Draw a replacement tile",
      "explanation": "A Gong needs a replacement tile; check for a win before discarding.",
      "source": "Rules: Special Moves"
    },
    {
      "id": "priority",
      "prompt": "One player declares Chi and another declares Pong on the same discard. Which has priority?",
      "options": [
        "Pong (碰)",
        "Chi (吃)",
        "The first spoken call",
        "The next player regardless of claim"
      ],
      "answer": "Pong (碰)",
      "explanation": "Pong has priority over Chi; a winning claim outranks both.",
      "source": "Rules: Call Priority"
    },
    {
      "id": "win-priority",
      "prompt": "A valid winning claim and a Pong are made on the same discard. Which has priority?",
      "options": [
        "Winning claim",
        "Pong",
        "The next seat’s draw",
        "The first spoken call"
      ],
      "answer": "Winning claim",
      "explanation": "A winning claim has the highest priority.",
      "source": "Rules: Call Priority"
    },
    {
      "id": "self-draw",
      "prompt": "You draw the tile that completes your legal winning hand. What is this called?",
      "options": [
        "Self-draw (自摸)",
        "Chi (吃)",
        "Pong (碰)",
        "Drawn hand (流局)"
      ],
      "answer": "Self-draw (自摸)",
      "explanation": "Self-draw means the winning tile comes from your own draw.",
      "source": "Rules: Winning a Hand"
    },
    {
      "id": "bonus",
      "prompt": "You draw a bonus tile. What do you do?",
      "options": [
        "Reveal it and draw a replacement",
        "Keep it in a sequence",
        "Discard it as an ordinary tile",
        "Count it as your pair"
      ],
      "answer": "Reveal it and draw a replacement",
      "explanation": "Bonus tiles are revealed and replaced, not counted in the playing hand.",
      "source": "Rules: Game Setup"
    }
  ],
  "hands": [
    {
      "id": "structure",
      "prompt": "Which is the standard Taiwanese winning hand structure?",
      "options": [
        "Five sets and one pair",
        "Four sets and one pair",
        "Five sets and two pairs",
        "Four sets and two pairs"
      ],
      "answer": "Five sets and one pair",
      "explanation": "Taiwanese Mahjong uses five sets and one pair.",
      "source": "Winning Hands: Understanding the Structure"
    },
    {
      "id": "count",
      "prompt": "How many playing tiles are in a standard complete Taiwanese hand with no Gongs?",
      "options": [
        "17",
        "16",
        "14",
        "18"
      ],
      "answer": "17",
      "explanation": "Five three-tile sets plus a two-tile pair total 17.",
      "source": "Winning Hands: Understanding the Structure"
    },
    {
      "id": "gong-count",
      "prompt": "A complete standard hand has exactly one declared Gong. How many physical playing tiles are there, excluding bonus tiles?",
      "options": [
        "18",
        "17",
        "16",
        "20"
      ],
      "answer": "18",
      "explanation": "A Gong has four tiles but counts as one set, adding one physical tile.",
      "source": "Winning Hands: Understanding the Structure"
    },
    {
      "id": "hand-pair",
      "prompt": "What can these two identical tiles form?",
      "options": [
        "A pair",
        "A triplet",
        "A sequence",
        "A Gong"
      ],
      "answer": "A pair",
      "explanation": "Two identical tiles make a pair.",
      "source": "Winning Hands: Example Combinations",
      "images": [
        {
          "file": "White.png",
          "alt": "White Dragon"
        },
        {
          "file": "White.png",
          "alt": "White Dragon"
        }
      ]
    },
    {
      "id": "ready",
      "prompt": "What does a ready hand (聽牌) mean?",
      "options": [
        "One tile away from winning",
        "Two tiles away from winning",
        "A hand with no pair",
        "A hand that has already won"
      ],
      "answer": "One tile away from winning",
      "explanation": "A ready hand needs one more tile to complete a winning hand.",
      "source": "Winning Hands: Ready Hands"
    },
    {
      "id": "wait",
      "prompt": "Four sets and a pair are complete. The only unfinished group is Five and Six Bamboo. Which two tiles can finish that sequence?",
      "options": [
        "Four or Seven Bamboo",
        "Three or Eight Bamboo",
        "Five or Six Bamboo",
        "Four or Seven Dots"
      ],
      "answer": "Four or Seven Bamboo",
      "explanation": "4–5–6 and 5–6–7 are both valid Bamboo sequences.",
      "source": "Winning Hands: Ready Hands",
      "images": [
        {
          "file": "Five Bamboo.png",
          "alt": "Five Bamboo"
        },
        {
          "file": "Six Bamboo.png",
          "alt": "Six Bamboo"
        }
      ]
    },
    {
      "id": "gap",
      "prompt": "Four sets and a pair are complete. The remaining tiles are Two and Four Bamboo. Which tile completes their sequence?",
      "options": [
        "Three Bamboo",
        "One Bamboo",
        "Five Bamboo",
        "Three Dots"
      ],
      "answer": "Three Bamboo",
      "explanation": "2–3–4 is a consecutive sequence in the same suit.",
      "source": "Winning Hands: Ready Hands; Example Combinations",
      "images": [
        {
          "file": "Two Bamboo.png",
          "alt": "Two Bamboo"
        },
        {
          "file": "Four Bamboo.png",
          "alt": "Four Bamboo"
        }
      ]
    },
    {
      "id": "legal",
      "prompt": "Is a complete standard structure always enough to declare a legal win?",
      "options": [
        "No, the table’s winning and scoring requirements also matter",
        "Yes, structure is the only requirement",
        "Only if all sets are triplets",
        "Only if no honors are present"
      ],
      "answer": "No, the table’s winning and scoring requirements also matter",
      "explanation": "A complete structure may also need to satisfy the agreed rules.",
      "source": "Winning Hands: Check Your Rules"
    },
    {
      "id": "full-flush",
      "prompt": "A hand uses only Dots, with no honors or other suits. What pattern name applies?",
      "options": [
        "Full flush (清一色)",
        "Half flush (混一色)",
        "Ready hand (聽牌)",
        "Gong (槓子)"
      ],
      "answer": "Full flush (清一色)",
      "explanation": "A full flush uses only one numbered suit.",
      "source": "Winning Hands: Check Your Rules"
    },
    {
      "id": "half-flush",
      "prompt": "A hand uses Bamboo and honor tiles only. What pattern name applies?",
      "options": [
        "Half flush (混一色)",
        "Full flush (清一色)",
        "Ready hand (聽牌)",
        "Gong (槓子)"
      ],
      "answer": "Half flush (混一色)",
      "explanation": "A half flush uses one numbered suit plus honors.",
      "source": "Winning Hands: Check Your Rules"
    },
    {
      "id": "tai",
      "prompt": "What should players agree on before calculating Tai (台)?",
      "options": [
        "The table’s scoring patterns and values",
        "Only the order of the suits",
        "Only the color of the tiles",
        "Only the order of the discards"
      ],
      "answer": "The table’s scoring patterns and values",
      "explanation": "Scoring values and winning requirements can vary by table.",
      "source": "Winning Hands: Check Your Rules"
    },
    {
      "id": "copies",
      "prompt": "What is wrong with a proposed hand containing five identical East Wind tiles?",
      "options": [
        "A regular tile type has only four copies",
        "East Wind cannot form a triplet",
        "Honors cannot form a pair",
        "All five tiles must be a Gong"
      ],
      "answer": "A regular tile type has only four copies",
      "explanation": "A valid hand cannot contain more than four copies of a regular tile type.",
      "source": "Winning Hands: A Complete Winning Hand"
    }
  ]
};
