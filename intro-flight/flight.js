(() => {
'use strict'
// The two standalone studies still use their own document and media folder.
// On the site, only the opening dialog owns the scene controls and scroll stops.
const flight = document.getElementById('flight')
if (flight && (!document.documentElement.classList.contains('flight-pending') || !flight.showModal)) {
  flight.remove()
  return
}
const root = flight || document
const $ = selector => root.querySelector(flight ? selector.replace('#', '#flight-') : selector)
const scroller = flight || window
const sitePhotos = {
  'bright-k10-cs-pink': 'assets/home/bright-k10-cs-pink.png',
  'bright-k10-xcomp': 'assets/home/bright-k10-xcomp.png',
  'bright-k10-jawz-lemon-lime': 'assets/home/bright-k10-jawz-lemon-lime.png',
  'guide-alpha-jawz-blue': 'assets/home/guide-alpha-jawz-blue.png',
  'bright-k10-hyperflex-purple': 'assets/home/bright-k10-hyperflex-purple.png',
  'under-leg-throw': 'assets/home/field-gallery/under-leg-throw.webp',
  'orange-return': 'assets/home/flight-orange-return.jpg',
  'jump-throw': 'assets/home/field-gallery/jump-throw.webp',
  'orange-catch': 'assets/home/flight-orange-catch.jpg',
  nuba: 'assets/home/flight-nuba.webp'
}
const masks = {
 nuba:[3888,705,1530,880,1870,`
    M1067 1713 Q1087 1709 1107 1694 L1095 1694 1109 1687
    Q1080 1667 1054 1626 Q1083 1661 1118 1674 L1102 1654 1131 1671 1122 1656 1140 1671
    L1140 1664 1156 1674 1150 1663 1166 1673 1185 1677 1176 1666 1192 1670
    Q1223 1661 1247 1635 L1240 1626 1256 1634 1252 1619 1275 1633
    L1261 1603 1286 1623 1280 1607 1297 1613 1288 1594 1309 1613
    Q1308 1599 1298 1580 Q1313 1594 1318 1610 Q1319 1587 1324 1611
    Q1336 1597 1333 1581 Q1340 1589 1346 1596 Q1355 1595 1362 1582
    Q1385 1573 1416 1582 L1400 1584 1430 1590 1420 1576 1448 1598
    L1439 1561 1458 1603 1466 1595 1470 1614 1477 1607 1480 1620
    Q1505 1634 1520 1618 Q1527 1644 1505 1686 L1511 1678 1499 1715
    L1506 1707 1498 1738 1508 1734 1499 1748 1507 1756 1497 1760
    L1517 1784 1510 1785 1519 1792 1500 1813 Q1541 1812 1545 1834
    L1534 1832 1551 1846 1543 1848 1551 1852 1533 1861 1544 1860 1519 1874
    L1533 1874 1516 1882 1530 1888 1518 1890 1531 1901 1528 1906
    L1536 1920 1530 1919 1534 1945 1530 1940 1542 1976 1537 1975 1546 1997
    L1540 1993 1547 2021 1541 2015 1550 2051 1543 2044 1550 2086
    L1547 2082 1555 2103 1543 2097 1547 2125 1542 2120 1538 2161
    Q1556 2182 1544 2215 Q1546 2263 1529 2305 L1533 2304 1524 2323 1529 2320
    L1517 2343 1522 2341 Q1505 2394 1499 2453 Q1483 2530 1490 2548
    Q1511 2570 1520 2593 L1548 2624 1544 2634 1540 2634
    Q1543 2651 1534 2663 L1539 2664 1527 2672 Q1524 2689 1504 2690
    L1514 2704 1506 2701 1509 2715 1498 2712 1500 2724 1484 2750
    L1489 2748 1481 2782 1477 2779 Q1470 2822 1479 2859
    Q1499 2943 1469 2998 L1474 2992 1453 3045 Q1442 3096 1453 3123
    Q1466 3141 1456 3189 Q1460 3230 1464 3250 Q1467 3276 1483 3283
    Q1510 3294 1524 3304 Q1536 3311 1541 3318 Q1546 3326 1532 3335
    Q1540 3360 1517 3361 Q1501 3364 1485 3355 Q1451 3364 1433 3335
    Q1421 3314 1423 3292
    Q1399 3258 1397 3197 Q1383 3169 1393 3135 Q1408 3075 1381 2995
    L1375 3008 1377 2966 1372 2979 Q1372 2923 1350 2868
    L1353 2882 1334 2844 1333 2856 1311 2825 1311 2837 1296 2815
    L1291 2820 1274 2800 1262 2811 1261 2798 1251 2814 1256 2773
    Q1226 2810 1205 2851 L1188 2908 1187 2897 1180 2934 1178 2923
    Q1159 3017 1162 3098 Q1166 3123 1176 3144 L1171 3189
    Q1170 3265 1162 3301 Q1163 3336 1144 3352 L1129 3356
    Q1118 3371 1093 3366 Q1068 3360 1074 3335 Q1084 3316 1097 3296 Q1113 3264 1111 3204 Q1101 3166 1112 3134
    Q1121 3086 1096 3003 L1097 3015 1084 2966 1083 2977 1073 2911
    L1069 2918 1066 2874 1062 2880 1067 2831 1059 2847 1065 2806
    L1056 2817 1062 2792 1040 2810 1056 2780 1032 2793 1046 2774
    Q1042 2763 1053 2750 Q1033 2756 1028 2751 L1040 2742
    Q1023 2745 1010 2736 L1027 2731 Q1012 2728 1007 2713
    Q957 2724 881 2703 Q842 2691 801 2647 L817 2653
    Q793 2635 779 2594 L792 2605 Q787 2584 761 2569
    Q787 2577 801 2588 Q785 2564 780 2530 Q798 2569 818 2574
    Q802 2548 798 2511 Q818 2559 841 2572 L826 2548
    Q840 2565 868 2577 L848 2551 Q876 2573 902 2578
    Q895 2556 880 2540 Q903 2553 918 2568 L908 2542
    Q922 2565 947 2577 Q957 2564 954 2534 L967 2577
    Q980 2567 983 2519 Q990 2557 997 2570 L1005 2557
    Q1029 2548 1035 2496 L1036 2512 1052 2476
    L1042 2499 1066 2476 1056 2494 1083 2467 1067 2473 1097 2456
    C1001 2404 959 2285 992 2177 Q1015 2088 1091 2021
    L1053 2014 1078 2015 Q1030 2008 1007 1984 L1035 1997 1007 1970 1042 1986
    Q1011 1964 994 1942 L1020 1955 1008 1942 1041 1947 1028 1938 1064 1931
    L1053 1931 1092 1912 1075 1914 1108 1897 1092 1897 1116 1872
    L1103 1879 1123 1845 1111 1857 1128 1821 1116 1827 1132 1805
    Q1090 1771 1067 1735 L1128 1791 1104 1756 1137 1785 1128 1737
    Q1125 1724 1098 1724 Q1081 1720 1067 1713 Z
  `,2592,0.75],
 catchRun:[2048,480,1397,320,324,`
    M536 1515 Q534 1512 539 1503 L545 1495 Q548 1492 547 1482 Q546 1478 549 1472
    L547 1460 Q542 1451 542.5 1443 Q543 1438 549.5 1436 Q549 1441 551 1446 L552 1444
    Q564 1445 567 1454 L568 1451 570 1454 Q573 1452 579 1451 L580 1446 583 1439
    L583 1442 587 1431 588 1434 Q595 1421 600 1419.5 Q606 1419 612 1435
    L614 1435 613 1441 615 1440 613 1446 616 1454 Q633 1461 639 1464
    Q654 1476 664 1480 Q680 1481 687 1487 L685 1487 693 1490 690 1491 Q698 1497 701 1504
    Q712 1508 725 1519 Q722 1512 724 1509 L722 1504 Q725 1495 732 1488
    Q735 1461 728 1436 Q721 1431 700 1431 L706 1429 700 1424 710 1425
    L702 1420 710 1422 708 1417 715 1419 713 1414 723 1416 722 1412
    Q742 1419 748 1434 Q756 1452 754 1476 L756 1473 753 1486 755 1484
    Q753 1492 748 1500 L750 1499 747 1505 Q750 1509 745 1518 L746 1516 Q741 1526 739 1537
    Q745 1543 748 1555 Q755 1567 758 1579 Q761 1591 767 1597 L764 1596 766 1609
    L764 1607 766 1614 768 1616 766 1616 Q770 1624 770 1632 Q769 1657 775 1672
    Q784 1683 781 1692 Q779 1697 773 1696 L768 1693 765 1689 761 1669
    Q758 1663 757 1650 Q757 1637 746 1630 Q741 1625 738 1613 Q729 1598 718 1592
    Q722 1606 710 1603 Q706 1608 700 1608 L700 1611 695 1610
    Q690 1614 687 1616 L681 1624 Q675 1631 679 1642 Q683 1653 682 1657
    Q676 1666 665 1680 L655 1694 Q647 1705 639 1706 L636 1705 633 1707
    Q627 1706 631 1698 Q633 1692 641 1686 L658 1671 Q664 1664 663 1650
    Q662 1644 657 1639 Q650 1629 652 1625 Q646 1628 639 1637
    Q635 1644 626 1643 L620 1644 Q614 1643 614 1635 Q607 1631 614 1627
    Q616 1625 624 1625 L631 1616 633 1612 641 1600 646 1587 647 1582
    L644 1582 640 1583 Q636 1578 631 1579 Q629 1587 638 1595 Q637 1597 631 1598 L626 1602
    L620 1603 614 1607 Q596 1614 589 1619 Q579 1632 569 1630
    L561 1634 Q558 1638 552 1638 Q544 1637 541 1632 Q539 1628 547 1624
    Q566 1617 572 1610 L587 1596 600 1578 601 1568 598 1547 Q595 1531 570 1519
    C572 1547 543 1588 518 1595 C493 1602 489 1578 509 1544 Q521 1527 536 1515Z
 `,1365,2],
 // The portrait uses the original 1574px coordinate system. The study masks use 800px.
 retrieve:[2361,141,805,1320,726,`
    M245 1156 Q249 1142 274 1126 Q306 1104 308 1084 L307 1068 305 1062 Q309 1051 325 1039 C345 1026 361 1008 389 1007
    L406 986 Q410 981 437 975 C447 973 456 966 467 969 Q469 977 465 992 Q493 990 516 983 Q515 990 495 999 L491 1002 484 1026 479 1024 475 1034
    Q503 1048 520 1054 Q535 1054 548 1066 L561 1070 592 1072 Q626 1080 663 1078 Q699 1075 731 1081 Q749 1082 784 1073
    C828 1064 888 1053 918 1047 Q958 1041 975 1038 Q1004 1035 1026 1042 Q1042 1044 1074 1044 L1106 1034 1156 1024
    Q1164 1016 1169 1004 L1176 993 Q1180 984 1184 962 L1194 930 Q1197 876 1202 860 Q1210 835 1237 832 L1250 830 1244 833 1252 834 1243 837 1252 838 Q1240 841 1238 847
    L1236 904 1234 902 1234 914 1230 947 1228 959 1226 967 1224 990 1229 984 1223 1003 1233 997 1226 1006 1232 1005 1224 1011 1235 1009 1226 1016 1235 1014 1226 1022 1238 1019 1220 1030 1230 1028 1223 1034 1229 1035 1220 1047 1224 1046 1217 1058 1224 1056 1212 1063 1220 1064 1203 1068 1214 1072 1199 1073 1212 1078
    Q1187 1077 1161 1068 C1141 1061 1128 1066 1120 1083 Q1138 1095 1169 1108 L1196 1115 1204 1123 1198 1122 1208 1131 1202 1130 1211 1143 1206 1141 1212 1155 1208 1151 1214 1177
    Q1216 1192 1233 1204 L1228 1203 1238 1215 1230 1213 1246 1232 1237 1229 1250 1244 1243 1243 1252 1260
    Q1276 1267 1337 1275 Q1346 1275 1349 1283 L1368 1311 Q1384 1330 1397 1360 L1408 1374 Q1423 1378 1423 1388 Q1439 1395 1436 1407 Q1437 1422 1427 1421 Q1401 1412 1388 1391 Q1365 1345 1341 1329 Q1327 1320 1284 1310 Q1269 1307 1238 1310 L1201 1307
    Q1221 1313 1224 1323 L1227 1396 1225 1406 1224 1456 1197 1456 Q1199 1431 1199 1396 Q1198 1374 1190 1365 Q1173 1340 1137 1328
    C1109 1322 1078 1309 1063 1300 L1033 1270 Q1019 1246 1001 1217 Q988 1195 960 1193 Q903 1209 866 1240 L881 1236 866 1245 842 1260 821 1269 Q782 1298 759 1307 Q721 1322 677 1319 L633 1314 Q616 1330 586 1396 L556 1456 515 1456 528 1423 Q548 1384 559 1332 Q534 1362 531 1374 L536 1369 Q534 1386 525 1388
    Q490 1385 424 1387 L354 1390 Q329 1393 308 1405 L296 1403 268 1412 Q242 1428 223 1430 Q215 1434 204 1428 Q186 1428 183 1422 L167 1414 175 1407 Q191 1396 199 1395 Q207 1386 229 1385
    C170 1363 178 1242 254 1169 Q244 1165 245 1156Z
    M358 1172 Q398 1156 410 1158 L419 1168 414 1179 428 1174 446 1188 459 1186 476 1212 479 1234 473 1250 472 1302 Q471 1320 462 1329 C426 1347 370 1351 321 1358 L301 1365 C350 1323 385 1225 358 1172Z
 `,1574,1],
 toss:[533,229,117,266,367,`M414 166 Q410 158 415 151 L414 147 Q421 123 443 130 Q465 130 459 166 Q472 178 480 216 L477 253 Q475 288 453 308 L439 358 Q439 372 444 384 Q447 405 440 437 L438 452 446 470 404 471 414 463 421 438 Q421 412 410 368 L409 343 407 313 397 299 402 287 378 284 349 293 340 302 326 306 329 294 335 290 327 286 342 281 356 274 371 263 347 245 Q303 242 277 232 L261 232 251 243 Q240 241 244 220 L246 198 Q250 180 260 190 L267 209 280 215 Q312 218 333 215 Q352 210 366 217 L399 221 402 202 Q397 195 406 182Z`],
 leap:[530,108,126,377,204,`M121 309 Q139 279 155 266 L169 259 Q186 218 201 205 L215 198 C216 182 270 190 277 147 Q292 155 277 174 L317 166 Q338 159 361 161 L370 150 385 148 Q399 137 415 143 L434 136 Q444 139 431 151 L412 162 Q473 159 472 171 Q471 175 441 174 Q431 185 412 182 L403 185 409 191 401 194 408 207 Q404 218 399 205 L397 198 386 209 382 225 L405 238 421 256 Q437 263 432 269 L421 266 403 246 370 232 362 244 398 258 422 284 Q423 290 411 286 L394 266 341 246 342 237 255 230 Q227 266 214 275 L190 282 Q178 294 173 310 Q162 325 158 312 L166 302 180 277 199 266 204 242 Q195 259 164 270 L143 292 132 308 Q121 318 121 309Z `],
 dog: [531, 28,106,630,350,`M45 414 Q41 390 57 395 L72 387 Q90 358 113 354 L129 345 Q123 329 145 291 Q150 268 172 249 Q131 262 110 251 L104 249 109 247 Q96 242 102 230 L99 226 103 227 Q95 210 101 192 L98 185 102 186 Q109 154 139 155 Q158 155 161 178 Q171 180 171 202 L184 208 Q192 202 201 211 Q208 209 218 215 Q226 222 252 214 Q340 217 405 204 Q454 180 470 183 Q464 177 476 176 L471 173 Q486 164 525 157 Q546 128 531 124 Q562 119 562 146 Q580 151 586 165 Q601 173 608 198 L642 220 Q648 227 633 237 L623 238 C670 286 620 370 546 345 L554 363 567 377 567 385 603 391 Q605 410 580 407 L562 404 547 395 536 393 531 384 483 359 Q458 364 462 358 Q431 341 403 340 Q386 346 375 342 L369 346 370 342 Q349 346 335 340 L328 342 330 339 Q300 336 292 332 L284 334 286 331 276 325 Q264 350 239 334 L226 347 223 358 220 354 Q191 389 168 393 L154 405 Q146 424 164 441 L157 445 139 441 Q116 401 126 395 L148 366 Q119 370 77 406 Q67 415 45 414Z M499 308 L524 324 Q512 305 512 286 L503 301 499 296Z`],
 player:[533,201,36,250,361,`M212 102 Q214 92 238 65 L245 46 Q248 42 249 49 L253 45 255 46 254 51 259 49 261 52 259 56 Q268 53 262 61 L259 65 270 63 Q275 67 261 69 L249 71 235 96 Q245 99 262 98 L291 97 301 100 Q283 84 286 65 L289 54 295 46 301 46 302 43 Q348 40 339 80 L330 97 345 98 344 87 353 76 347 79 343 76 348 69 361 59 377 56 Q399 49 420 57 Q428 67 412 86 L401 99 399 121 376 141 Q373 179 395 196 L402 206 400 213 Q431 243 437 269 Q442 292 424 330 L418 353 437 374 Q447 390 432 388 L417 378 397 361 Q396 356 401 345 L408 321 Q405 302 413 282 L394 272 386 282 379 286 371 270 352 247 Q298 258 288 217 L281 171 Q278 137 239 120 Q207 116 212 102Z`]
}
const scenes = [
 ['K-10','Competition Standard','bright-k10-cs-pink','#e80465',-12,20,-14],
 ['Disc Dog','Under Leg','under-leg-throw','#fa6b27',0,0,0,'toss'],
 ['K-10','X-Comp','bright-k10-xcomp','#ff530a',24,51,17],
 flight ? ['Disc Dog','Return','orange-return','#ff7210',0,0,0,'retrieve']
        : ['Disc Dog','Airborne','airborne-orange','#ff7210',0,0,0,'leap'],
 ['K-10','Jawz','bright-k10-jawz-lemon-lime','#c4cb00',-27,39,23],
 ['Disc Dog','Throw','jump-throw','#cb0056',0,0,0,'player'],
 ['Alpha','Jawz','guide-alpha-jawz-blue','#144bcd',19,-42,-23],
 flight ? ['Disc Dog','Catch','orange-catch','#ff7210',0,0,0,'catchRun']
        : ['Disc Dog','Catch','jawz-run','#ee003a',0,0,0,'dog'],
 ['K-10','Hyperflex','bright-k10-hyperflex-purple','#7025a0',-9,18,12]
]
if (flight) scenes.push(['Disc Dog','Nuba','nuba','#da0077',0,0,0,'nuba'])
const end=scenes.length-1
$('#total').textContent=String(scenes.length).padStart(2,'0')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
if (!flight) {
  history.scrollRestoration = 'manual'
  document.body.style.height = (100 + end * 72) + 'vh'
}
const step = () => flight ? (flight.scrollHeight - flight.clientHeight) / end
  : (document.documentElement.scrollHeight - innerHeight) / end
const offset = () => flight ? flight.scrollTop : window.scrollY
const go = i => scroller.scrollTo({
  top: Math.min(end, Math.max(0, i)) * step(),
  behavior: reduced ? 'instant' : 'smooth'
})
// Only the two planted paws were hidden by the grass. Blend in their restored
// tips below the ankles and retain the actual photograph everywhere else.
function drawPaws(ctx, paws) {
  ctx.save()
  const fade = ctx.createLinearGradient(0,1428,0,1453)
  fade.addColorStop(0,'transparent')
  fade.addColorStop(1,'black')
  ctx.globalCompositeOperation = 'destination-out'
  ctx.fillStyle = fade
  ctx.fillRect(445,1428,140,32)
  ctx.fillRect(1145,1428,105,32)
  ctx.globalCompositeOperation = 'destination-over'
  ctx.drawImage(paws,0,0,164,105,445,1426,139,84)
  ctx.drawImage(paws,824,0,142,105,1145,1426,105,82)
  ctx.restore()
}
const ready=[]
const views=scenes.map(([series,title,file,color,z,x,y,kind],i)=>{
 const player=kind==='player'||kind==='toss'
 const photo=new Image()
 photo.src = flight ? sitePhotos[file] : 'media/' + file + (kind ? '.webp' : '.png')
 const frame=document.createElement(kind?'canvas':'div')
 const actionClass=player?'player':kind==='catchRun'?'catch-run':kind==='nuba'?'nuba':'dog'
 frame.className='frame '+(kind?'action '+actionClass:'disc')
 let ghost
 if(kind){
   ghost=frame.cloneNode()
   ghost.className='ghost action '+actionClass
   $('#ghosts').append(ghost)
   const paws = kind === 'retrieve' ? new Image() : null
   if (paws) paws.src = 'assets/home/flight-return-paws.png'
   ready.push(Promise.all([photo.decode(), paws?.decode()]).then(()=>{
     const [h,left,top,w,height,path,sourceWidth=800,scale=3]=masks[kind]
     for(const canvas of [frame,ghost]){
       canvas.width=w*scale
       canvas.height=height*scale
       const ctx=canvas.getContext('2d')
       ctx.scale(scale,scale)
       ctx.translate(-left,-top)
       ctx.save()
       ctx.clip(new Path2D(path),'evenodd')
       ctx.drawImage(photo,0,0,sourceWidth,h)
       ctx.restore()
       if (paws) drawPaws(ctx, paws)
     }
   }))
 }else{
   frame.style.setProperty('--rim',color)
   for(let d=12;d>0;d--){
     const rim=document.createElement('div')
     rim.className='rim'
     rim.style.transform='translateZ(-'+d*1.45+'px)'
     rim.style.filter='brightness('+(0.62+0.32*Math.sin(d*.26))+')'
     frame.append(rim)
   }
   photo.alt=series+' '+title
   frame.append(photo)
   ready.push(photo.decode())
 }
 $('#frames').append(frame)
 const anchor=document.createElement('div')
 if (flight) {
   anchor.className = 'flight-stop'
   anchor.style.top = (i * 72) + '%'
   flight.append(anchor)
 } else {
   anchor.style.cssText = 'height:72vh;scroll-snap-align:start'
   document.body.append(anchor)
 }
 const dot=document.createElement('button')
 dot.setAttribute('aria-label',series+' '+title)
 dot.onclick=()=>go(i)
 $('nav').append(dot)
 return {frame,ghost,dot}
})
const clamp=v=>Math.min(1,Math.max(0,v))
const ease=v=>clamp(v)**2*(3-2*clamp(v))
const center='translate(-50%,-50%) '
const intro=$('#intro'),ui=$('#ui')
const brand=$('#brand'),mark=$('#brand img'),korea=$('#brand span')
const backdrop=$('#backtype')
function moveBrand(elapsed){
 const progress=ease((elapsed-4200)/1400)
 if(reduced || progress===1){ if(backdrop)backdrop.style.opacity=0
   mark.style.cssText='height:auto'
   korea.style.cssText=''
   brand.style.visibility='visible'
   return
 }
 const width=intro.offsetWidth
 const cx=brand.parentElement.clientWidth/2
 const cy=brand.parentElement.clientHeight*.49
 const remaining=1-progress
 const targetX=brand.offsetLeft+mark.offsetWidth/2
 const targetY=brand.offsetTop+mark.offsetHeight/2
 const scale=1+(width*1.01/mark.offsetWidth-1)*remaining
 mark.style.opacity=ease((elapsed-4200)/380)*(.42+.58*progress)
 mark.style.transform='translate('+((cx-targetX)*remaining)+'px,'+((cy-targetY)*remaining)+'px) scale('+scale+')'
 if(backdrop){
   const appear=ease((elapsed-1650)/1550)
   const drift=ease((elapsed-1650)/3800)
   const x=brand.offsetLeft+korea.offsetLeft+korea.offsetWidth/2
   const y=brand.offsetTop+korea.offsetTop+korea.offsetHeight/2
   const arc=Math.sin(Math.PI*progress)
   const dx=(cx+(drift-.5)*innerWidth*.06-x)*remaining+arc*cx*.19
   const dy=(cy-y)*remaining-arc*cy*.18
   const small=1+remaining*remaining*3
   const large=(.9+.12*drift)*remaining**3+small*korea.offsetWidth/backdrop.offsetWidth*progress
   const blend=ease(progress/.65)
   backdrop.style.opacity=.106*appear*(1-blend)
   backdrop.style.transform=center+'translate('+(x+dx-cx)+'px,'+(y+dy-cy)+'px) skewX('+(-10*remaining)+'deg) scale('+large+')'
   korea.style.opacity=ease(progress)
   korea.style.filter='blur('+(5*remaining**2)+'px)'
   korea.style.transform='translate('+dx+'px,'+dy+'px) scale('+small+')'
   brand.style.visibility='visible'
   return
 }
 const appear=ease((elapsed-2650)/1000)
 const font=parseFloat(getComputedStyle(korea).fontSize)
 const factor=1+(Math.min(38,width*.051)/font-1)*remaining
 const below=cy+width*.337+Math.min(55,width*.082)
 const x=korea.offsetLeft+korea.offsetWidth/2+brand.offsetLeft
 const y=korea.offsetTop+korea.offsetHeight/2+brand.offsetTop
 korea.style.opacity=appear
 korea.style.letterSpacing=(.32+remaining*(.2+.48*(1-appear)))+'em'
 korea.style.transform='translate('+((cx-x)*remaining-Math.sin(progress*Math.PI)*cx*.26)+'px,'+((below-y)*remaining+10*(1-appear))+'px) scale('+factor+')'
 brand.style.visibility='visible'
}
let start=0,pos=0,active=-1,previous=0,animationId=0
let leaving = false
function enterHome() {
  if (leaving || !flight.open) return
  leaving = true
  cancelAnimationFrame(animationId)
  const finish = () => {
    if (!flight.open) return
    flight.close()
    document.getElementById('main').focus({ preventScroll: true })
  }
  if (reduced) return finish()
  const timing = { duration: 720, easing: 'cubic-bezier(.4,0,.18,1)', fill: 'forwards' }
  for (const part of [ui, brand, $('#skip'), $('#shade')]) {
    part.animate({ opacity: 0 }, { duration: 160, fill: 'forwards' })
  }
  flight.animate([{ opacity: 1, offset: .2 }, { opacity: 0 }], timing).onfinish = finish
}

// A single wheel notch is often shorter than half a snap interval. Accumulate
// fine trackpad input and move one scene at a time, leaving touch scrolling native.
let wheelDistance = 0, lastWheel = 0, nextWheel = 0
function onWheel(event) {
  if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
  event.preventDefault()
  if (ui.inert || leaving) return
  const now = performance.now()
  if (now < nextWheel) return
  if (now - lastWheel > 180 || wheelDistance * event.deltaY < 0) wheelDistance = 0
  lastWheel = now
  wheelDistance += event.deltaY * (event.deltaMode === 0 ? 1 : event.deltaMode === 1 ? 16 : step())
  if (Math.abs(wheelDistance) < 32) return
  go(active + Math.sign(wheelDistance))
  wheelDistance = 0
  nextWheel = now + (reduced ? 260 : 500)
}

function onKey(event) {
  if (!flight.open || event.altKey || event.ctrlKey || event.metaKey || event.isComposing || leaving) return
  if (event.key === 'Enter' && active === end && event.target !== $('#repeat') &&
      !event.target.closest?.('nav button[aria-current="false"]')) {
    event.preventDefault()
    enterHome()
    return
  }
  if (ui.inert) return
  const target = { ArrowDown: active+1, ArrowRight: active+1, PageDown: active+1,
    ArrowUp: active-1, ArrowLeft: active-1, PageUp: active-1, Home: 0, End: end }[event.key]
  if (target !== undefined) {
    event.preventDefault()
    go(target)
  }
}

function replay(){
 if (flight) $('.flight-stage').focus({preventScroll:true})
 scroller.scrollTo({ top: 0, behavior: 'instant' })
 start=performance.now()
 pos=0
 ui.inert=true
 ui.classList.remove('on')
 intro.hidden=false
 moveBrand(0)
 intro.getAnimations().forEach(a=>a.cancel())
 intro.animate([
   [0,.08,0,0,0,0],[.48,.96,0,0,1,0],[.58,.98,-2.4,5,1,0],
   [.69,1,1.8,-4,1,0],[.76,1.01,0,0,1,0],[.9,1.025,0,0,0,1],[1,1.025,0,0,0,1]
 ].map(([offset,s,z,y,opacity,white])=>({offset,opacity,filter:'brightness('+(1+white*10)+') grayscale('+white+')',
 transform:center+'perspective(1200px) rotateY('+y+'deg) rotate('+z+'deg) scale('+s+')',easing:'ease-in-out'})),
 {duration:reduced?200:5600,fill:'forwards'})
}
$('#repeat').onclick=()=>{replay(); if (reduced) render(performance.now())}
const next = $('#next')
next.onclick = () => {
  if (active !== end) return go(active + 1)
  if (flight) enterHome()
  else replay()
}
function select(i){
 active=i
 const [series,title,,color]=scenes[i]
 ui.style.setProperty('--accent',color)
 $('#series').textContent=series.toUpperCase()
 $('#label').textContent=title
 $('#number').textContent=String(i+1).padStart(2,'0')
 if (flight) {
   const last = i === end
   next.classList.toggle('enter',last)
   next.setAttribute('aria-label',last ? '입장하기' : '다음 장면')
   $('#next span').textContent = last ? '입장하기' : 'SCROLL'
   $('#skip').hidden = last
 } else {
   $('#next span').textContent = i===end ? 'REPLAY' : 'SCROLL'
   $('#next svg').style.transform = i===end ? 'rotate(180deg)' : ''
 }
 views.forEach(({dot},j)=>dot.setAttribute('aria-current',i===j))
}
function render(now){
 const elapsed=now-start
 const reveal=reduced?1:ease((elapsed-4200)/1400)
 if(!intro.hidden){
   moveBrand(elapsed)
   if(elapsed>=5600 || reduced)intro.hidden=true
 }
 if(reveal>.68 && ui.inert){ui.inert=false;ui.classList.add('on')}
 if (ui.inert && offset()) scroller.scrollTo({top:0,behavior:'instant'})
 const target=clamp(offset()/step()/end)*end
 pos+=(target-pos)*(reduced?1:1-Math.exp(-(now-previous)/105))
 previous=now
 const t=reduced?0:now/1000
 const index=Math.round(pos)
 if(active!==index)select(index)
 $('#fill').style.transform='scaleX('+((pos+1)/(end+1))+')'
 let shade=0
 views.forEach(({frame,ghost},i)=>{
   const d=pos-i, a=Math.abs(d), direction=i%2?1:-1
   const neighbor=scenes[i+Math.sign(d)]
   const flip=!ghost && neighbor && !neighbor[7]
   const opacity=reveal*(1-ease((a-(flip?.44:.26))/(flip?.12:.48)))
   frame.style.opacity=opacity
   if(ghost)ghost.style.opacity=opacity*.135
   if(!opacity)return
   const wave=Math.sin(t*1.35+i)*reveal
   const [, , , ,z,x,y]=scenes[i]
   if(ghost){
     const dx=(scenes[i][7]==='player'||scenes[i][7]==='toss'?1:-1)
     frame.style.transform=center+'translate('+(dx*(d*66+3)+wave)+'vw,'+(-12*Math.sin(d*3)+wave*1.2)+'vh) rotate('+(wave*1.6+d*9)+'deg)'
     ghost.style.transform=center+'translate('+(dx*(d*24-16)-wave*2.8)+'vw,'+(-8+wave*3)+'vh) scale(1.88)'
   }else{
     shade+=opacity*(.77-wave*.12)
     const tilt=flip?x+(Math.sign(x)*86-x)*ease(a*2):x+d*45
     const size=(.985+.015*reveal)*(1-a*.18)
     frame.style.transform=center+'translate('+(flip?0:direction*d*69)+'vw,'+(wave*1.15-6*Math.sin(d*3))+'vh) perspective(1600px) scale('+size+') rotate('+(z*reveal+wave*2+d*42)+'deg) rotateX('+(tilt*reveal+wave*4)+'deg) rotateY('+((y*Math.max(0,1-a*2)+4*Math.cos(t))*reveal)+'deg) rotate('+(d*124)+'deg)'
   }
 })
 $('#shade').style.opacity=shade
 if (!reduced) animationId = requestAnimationFrame(render)
}
function startFlight() {
  replay()
  render(performance.now())
}
if (flight) {
  intro.src = mark.src = 'assets/hyperflite-emblem.png'
  $('#skip').onclick = enterHome
  flight.addEventListener('wheel',onWheel,{passive:false})
  document.addEventListener('keydown',onKey)
  flight.addEventListener('cancel',event=>{
    event.preventDefault()
    enterHome()
  })
  flight.addEventListener('close',()=>{
    document.removeEventListener('keydown',onKey)
    cancelAnimationFrame(animationId)
    flight.remove()
  }, {once:true})
  flight.showModal()
  // Let images decode during the opening logo, never hold up the skip control.
  startFlight()
  Promise.allSettled(ready).then(results=>{
    if (results.some(result=>result.status==='rejected')) enterHome()
  })
} else {
  Promise.allSettled(ready).then(startFlight)
}
if (reduced) {
  scroller.addEventListener('scroll',()=>render(performance.now()),{passive:true})
}
})()
