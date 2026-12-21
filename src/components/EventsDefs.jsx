// Shared SVG symbols for the event cards (ported from wedding-invitation-2/src/components/SvgDefs.jsx).
// Rendered once inside EventsSection; cards reference them with <use href="#...">.
export default function EventsDefs() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      width="0"
      height="0"
    >
      <defs>
        {/* Lotus horizontal section divider */}
        <symbol id="div" viewBox="0 0 180 28">
          <path
            d="M14 16 H50 M56 16 H73 M107 16 H124 M130 16 H166"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="53" cy="16" r="1.9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="76" cy="16" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="104" cy="16" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="127" cy="16" r="1.9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M79 20 Q90 23 101 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M90 19 C86 12 87 6 90 3 C93 6 94 12 90 19 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M88 19 C81 17 77 12 79 8 C84 9 87 13 88 19 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M92 19 C99 17 103 12 101 8 C96 9 93 13 92 19 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </symbol>

        {/* Swaying banana / palm tree illustration */}
        <symbol id="treeSym" viewBox="0 0 118 167">
          <path
            d="M56.5 164 C56.5 130 57 98 57.5 64 L60.5 64 C61 98 61.5 130 61.5 164 Z"
            fill="#8b7028"
            stroke="#d4ab55"
            strokeWidth="0.85"
          />
          <path
            d="M57 82 H61 M57 98 H61 M56.8 114 H61.2 M56.6 130 H61.4 M56.5 146 H61.5"
            fill="none"
            stroke="#b58f3d"
            strokeWidth="0.7"
          />
          <ellipse cx="59" cy="63" rx="4.2" ry="3.2" fill="#9c7a32" stroke="#d4ab55" strokeWidth="0.6" />
          {[
            'M59 59 C38 38 14 40 3 56 C20 55 39 57 59 61 Z',
            'M59 59 C80 38 104 40 115 56 C98 55 79 57 59 61 Z',
            'M59 60 C34 62 12 75 7 95 C22 83 41 72 59 63 Z',
            'M59 60 C84 62 106 75 111 95 C96 83 77 72 59 63 Z',
          ].map((d, i) => (
            <path
              key={`rear-${i}`}
              d={d}
              fill="#2b5a1e"
              stroke="#1a3a12"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
          ))}
          {[
            'M59 58 C53 33 53 12 59 2 C65 12 65 33 59 58 Z',
            'M58 58 C41 34 26 17 15 11 C28 26 42 43 58 60 Z',
            'M60 58 C77 34 92 17 103 11 C90 26 76 43 60 60 Z',
            'M58 59 C34 45 14 44 2 59 C19 57 39 58 58 61 Z',
            'M60 59 C84 45 104 44 116 59 C99 57 79 58 60 61 Z',
            'M57 61 C32 63 14 78 10 97 C26 83 42 71 58 63 Z',
            'M61 61 C86 63 104 78 108 97 C92 83 76 71 60 63 Z',
            'M58 63 C42 77 32 95 33 112 C42 96 51 79 59 64 Z',
            'M60 63 C76 77 86 95 85 112 C76 96 67 79 59 64 Z',
          ].map((d, i) => (
            <path
              key={`front-${i}`}
              d={d}
              fill={i % 2 === 0 ? '#4e8935' : '#3d772c'}
              stroke="#214617"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
          ))}
          {[
            'M59 58 Q59 28 59 4',
            'M58 58 Q37 33 17 13',
            'M60 58 Q81 33 101 13',
            'M58 59 Q28 51 4 58',
            'M60 59 Q90 51 114 58',
            'M58 61 Q34 73 12 95',
            'M60 61 Q84 73 106 95',
            'M58 63 Q44 84 34 109',
            'M60 63 Q74 84 84 109',
          ].map((d, i) => (
            <path
              key={`rib-${i}`}
              d={d}
              fill="none"
              stroke="#add47f"
              strokeWidth="0.7"
              strokeOpacity="0.82"
              strokeLinecap="round"
            />
          ))}
        </symbol>

        {/* Layered sage-leaf bush mound */}
        <symbol id="bushSym" viewBox="0 0 520 308">
          <path
            d="M20 304 C10 245 48 192 98 182 C116 118 176 86 242 100 C288 58 368 78 398 140 C458 146 504 205 496 304 Z"
            fill="#284f1c"
            stroke="#173110"
            strokeWidth="2.5"
          />
          {[
            { cx: 74, cy: 268, r: 44, c: '#3b712a', h: '#5a9443' },
            { cx: 146, cy: 256, r: 52, c: '#447d32', h: '#65a04d' },
            { cx: 234, cy: 262, r: 54, c: '#3f762d', h: '#5f9a48' },
            { cx: 326, cy: 258, r: 54, c: '#457e33', h: '#67a24f' },
            { cx: 416, cy: 264, r: 48, c: '#3d742b', h: '#5d9845' },
            { cx: 118, cy: 196, r: 46, c: '#4c8839', h: '#6eab56' },
            { cx: 204, cy: 176, r: 54, c: '#52903f', h: '#75b25c' },
            { cx: 300, cy: 172, r: 56, c: '#4f8c3c', h: '#73b05a' },
            { cx: 382, cy: 198, r: 48, c: '#4a8537', h: '#6ba853' },
            { cx: 254, cy: 122, r: 48, c: '#5c9b47', h: '#82be68' },
            { cx: 186, cy: 132, r: 38, c: '#569442', h: '#7bb762' },
            { cx: 326, cy: 134, r: 40, c: '#559341', h: '#79b560' },
          ].map((m, idx) => (
            <g key={idx} transform={`translate(${m.cx} ${m.cy})`}>
              {Array.from({ length: 12 }).map((__, p) => {
                const rx = (m.r * 0.56).toFixed(1)
                const ry = (m.r * 0.34).toFixed(1)
                return (
                  <ellipse
                    key={p}
                    cx={rx}
                    cy="0"
                    rx={rx}
                    ry={ry}
                    transform={`rotate(${p * 30})`}
                    fill={m.c}
                    stroke="#1c3813"
                    strokeWidth="2"
                  />
                )
              })}
              {Array.from({ length: 8 }).map((__, p) => {
                const rx = (m.r * 0.34).toFixed(1)
                const ry = (m.r * 0.22).toFixed(1)
                return (
                  <ellipse
                    key={`hi-${p}`}
                    cx={rx}
                    cy="0"
                    rx={rx}
                    ry={ry}
                    transform={`rotate(${p * 45 + 15})`}
                    fill={m.h}
                    stroke="#1e3d14"
                    strokeWidth="1.5"
                  />
                )
              })}
              <circle cx="0" cy="0" r={(m.r * 0.16).toFixed(1)} fill={m.h} />
            </g>
          ))}
        </symbol>

        {/* Gold peacock path & motion clips (feet ~431,556; neck pivot 395,255; tail hinge y=570) */}
        <clipPath id="pkHeadClip">
          <rect x="260" y="70" width="220" height="196" />
        </clipPath>
        <clipPath id="pkMidClip">
          <rect x="300" y="254" width="320" height="322" />
        </clipPath>
        <clipPath id="pkTailClip">
          <rect x="300" y="566" width="520" height="540" />
        </clipPath>
        <path
          id="pkPath"
          fillRule="evenodd"
          d="
            M 396 254
            C 390 228 386 206 382 190
            C 377 174 366 164 348 172
            L 322 182
            L 345 189
            C 352 191 358 202 364 222
            C 369 240 374 252 379 262
            C 366 292 356 334 366 380
            C 375 418 394 456 418 494
            L 424 552
            L 404 560
            L 432 558
            L 445 562
            L 437 552
            L 442 508
            C 454 526 468 548 480 572
            C 502 614 532 674 568 742
            C 596 794 632 856 664 904
            Q 642 930 618 920
            Q 614 962 582 958
            Q 572 996 534 992
            Q 514 1022 478 1008
            Q 452 1030 420 1004
            Q 388 1008 370 976
            C 386 908 408 836 428 766
            C 444 710 452 644 452 576
            C 482 544 510 494 516 440
            C 524 388 494 334 452 292
            C 430 270 412 260 396 254 Z

            M 378 168 L 392 128 L 397 131 L 383 170 Z
            M 384 170 L 407 136 L 412 140 L 388 173 Z
            M 389 174 L 419 150 L 423 155 L 392 178 Z
            M 392 125 A 6.5 6.5 0 1 1 391.9 125 Z
            M 409 133 A 6.5 6.5 0 1 1 408.9 133 Z
            M 421 147 A 6.5 6.5 0 1 1 420.9 147 Z

            M 358 177 A 4.5 4.5 0 1 0 358.1 177 Z

            M 386 286 Q 402 282 414 294 Q 398 296 386 286 Z
            M 382 314 Q 400 310 418 326 Q 398 328 382 314 Z
            M 384 346 Q 406 342 426 362 Q 402 364 384 346 Z
            M 392 382 Q 416 378 440 400 Q 414 402 392 382 Z
            M 406 420 Q 430 418 452 440 Q 426 442 406 420 Z

            M 454 332 Q 478 346 496 374 Q 476 364 454 332 Z
            M 454 368 Q 482 384 500 418 Q 478 406 454 368 Z
            M 450 406 Q 478 424 496 462 Q 472 446 450 406 Z
            M 446 446 Q 470 464 484 500 Q 464 484 446 446 Z

            M 464 592 Q 452 678 424 762 Q 458 680 470 594 Z
            M 484 610 Q 484 714 454 824 Q 492 718 492 612 Z
            M 504 634 Q 520 738 498 866 Q 528 742 512 636 Z
            M 524 662 Q 556 762 552 886 Q 564 764 532 664 Z

            M 468 620 C 482 624 490 642 480 656 C 468 650 462 634 468 620 Z
            M 472 629 C 478 632 481 640 477 647 C 471 644 469 636 472 629 Z

            M 508 674 C 524 680 532 698 522 714 C 508 708 502 690 508 674 Z
            M 513 684 C 520 688 523 696 518 704 C 512 700 509 692 513 684 Z

            M 442 710 C 458 716 466 734 456 750 C 442 744 436 726 442 710 Z
            M 447 720 C 454 724 457 732 452 740 C 446 736 443 728 447 720 Z

            M 548 738 C 566 744 574 764 562 782 C 546 774 540 756 548 738 Z
            M 553 749 C 561 753 564 762 558 770 C 551 766 548 757 553 749 Z

            M 484 778 C 502 784 510 804 498 822 C 482 814 476 796 484 778 Z
            M 489 789 C 497 793 500 802 494 810 C 487 806 484 797 489 789 Z

            M 418 814 C 436 820 444 840 432 858 C 416 850 410 832 418 814 Z
            M 423 825 C 431 829 434 838 428 846 C 421 842 418 833 423 825 Z

            M 594 824 C 612 830 620 852 608 870 C 590 862 586 842 594 824 Z
            M 599 836 C 607 840 610 849 604 857 C 597 853 594 844 599 836 Z

            M 534 862 C 552 868 560 890 548 908 C 530 900 526 880 534 862 Z
            M 539 874 C 547 878 550 887 544 895 C 537 891 534 882 539 874 Z

            M 464 892 C 482 898 490 920 478 938 C 460 930 456 910 464 892 Z
            M 469 904 C 477 908 480 917 474 925 C 467 921 464 912 469 904 Z

            M 398 908 C 416 914 424 936 412 954 C 394 946 390 926 398 908 Z
            M 403 920 C 411 924 414 933 408 941 C 401 937 398 928 403 920 Z

            M 576 916 C 594 922 602 942 590 958 C 572 950 568 932 576 916 Z
            M 581 927 C 588 931 591 939 586 946 C 579 942 576 934 581 927 Z

            M 510 946 C 528 952 536 972 524 988 C 506 980 502 962 510 946 Z
            M 515 957 C 522 961 525 969 520 976 C 513 972 510 964 515 957 Z

            M 438 954 C 456 960 464 980 452 996 C 434 988 430 970 438 954 Z
            M 443 965 C 450 969 453 977 448 984 C 441 980 438 972 443 965 Z
          "
        />
      </defs>
    </svg>
  )
}
