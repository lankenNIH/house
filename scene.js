// Coordinates follow the room photograph in a 1200 × 666 reference frame.
const roomWidth = 1200;
const roomHeight = 666;

function luminance(red, green, blue) {
  return red * .2126 + green * .7152 + blue * .0722;
}

const roomMasks = {
  'kitchen-cabinets': {
    reference: [201, 184, 163],
    outline: `
      M54 150 L199 154 L199 163 L195 168 L195 268 L115 266 L114 258 L111 258
      L110 250 L105 251 L102 258 L94 257 L89 263 L83 260 L77 265 L72 261 L64 267 L54 267 Z
      M293 161 L410 168 L472 155 L470 151 L530 141 L531 152 L541 213 L542 235
      L472 236 L472 268 L387 267 L297 268 L296 220 L300 220 L300 210 L296 204 Z
      M367 167 L371 167 L373 183 L372 197 Q370 211 366 198 L367 183 Z
      M539 146 L589 136 L593 141 L591 268 L541 268 L542 213 Z
      M586 127 L687 108 L747 119 L745 129 L747 397 L711 399 L708 404 L686 410
      L685 190 L591 198 L589 137 Z
      M56 322 L150 317 L150 401 L55 412 Z
      M212 317 L298 313 L301 329 L212 333 Z
      M363 310 L407 308 L459 316 L458 341 L375 327 L362 327 Z
      M516 325 L591 331 L594 438 L516 413 Z`,
  },
  'island-cabinets': {
    reference: [190, 171, 149],
    outline: `
      M182 344 L217 372 L470 352 L470 474 L459 478 L457 428 L452 414
      L459 375 Q458 357 444 360 Q397 360 385 371 Q375 381 373 393
      Q366 395 366 402 L368 415 L368 469 L352 475 L347 422
      Q358 414 358 385 Q358 367 350 367 Q316 367 294 375 Q277 382 274 403
      Q261 404 261 416 L259 501 L235 504 L235 517 L218 520 L181 470 Z
      M278 427 L290 427 L284 490 L272 494 Z
      M301 428 L320 424 L320 471 L298 476 Z
      M326 425 L341 422 L346 468 L328 472 Z
      M382 415 L396 416 L394 448 L381 455 Z
      M407 415 L414 413 L415 445 L405 449 Z
      M426 413 L443 409 L446 443 L427 444 Z`,
  },
  'dining-cabinets': {
    reference: [209, 192, 174],
    outline: `
      M866 106 L1175 62 L1193 74 L1197 289 L1171 293 L870 285 L872 116 Z
      M885 121 L916 116 L916 269 L885 269 Z
      M932 116 L964 112 L964 271 L931 271 Z
      M1052 98 L1090 93 L1090 271 L1052 271 Z
      M1112 92 L1154 89 L1157 274 L1112 273 Z
      M852 360 L948 371 L949 461 L868 443 L851 448 Z
      M1029 382 L1177 394 L1195 380 L1198 538 L1187 552 L1181 551
      L1186 518 L1191 453 Q1193 437 1184 437 L1179 441 L1173 454
      Q1163 462 1140 465 L1136 470 L1131 485 L1124 482 L1119 493
      L1029 476 Z`,
  },
  'kitchen-counter': {
    reference: [226, 209, 188],
    outline: `
      M56 316 L92 313 L113 313 L116 312 L191 306 L244 302 L244 307
      L281 306 L282 304 L298 305 L296 312 L211 317 L151 321 L56 323 Z
      M360 303 L405 302 L457 307 L459 318 L407 310 L365 312 Z
      M474 319 L550 314 L557 313 L561 316 L570 318 L581 315 L591 316
      L592 330 L514 325 L475 320 Z`,
  },
  'island-counter': {
    reference: [231, 216, 195],
    outline: `
      M178 334 L310 328 Q309 337 320 342 Q343 347 350 337 L349 326
      L375 325 L479 342 L479 350 L218 372 L178 343 Z`,
  },
  'bar-counter': {
    reference: [224, 208, 189],
    outline: `
      M848 349 L868 345 L915 344 L916 354 Q977 366 998 354 L997 351
      L1108 361 Q1137 371 1155 356 L1197 371 L1197 380 L1176 394
      L850 361 Z`,
  },
  hardwood: {
    reference: [173, 133, 96],
    outline: `
      M0 657 L54 437 L55 412 L183 400 L180 470 L219 521 L236 519 L238 505
      L260 501 L259 516 L265 516 L271 499 L289 495 L288 532 L295 533 L301 491
      L348 479 L352 518 L360 516 L356 479 L367 475 L365 492 L371 490 L378 475 L397 469
      L396 510 L403 509 L407 466 L434 462 L440 493 L446 491 L443 460 L452 457
      L454 499 L460 496 L458 478 L470 474 L472 452 L476 452 L476 442 L472 442
      L472 402 L515 412 L593 438 L610 515 L579 522 L573 473 L569 437 L564 422
      L558 424 L463 446 L454 441 L452 445 L476 554 L455 563 L423 553 L395 540
      L373 519 L366 521 L386 590 L391 666 L0 666 Z
      M301 490 L348 478 L347 470 L326 476 L325 471 L320 474 L302 478 Z
      M382 467 L397 462 L397 455 L385 458 Z M408 459 L433 452 L431 447 L407 453 Z
      M473 482 L480 480 L496 552 L483 557 Z
      M494 475 L501 473 L523 543 L513 547 Z
      M517 468 L523 466 L544 535 L538 537 Z
      M536 462 L550 457 L563 530 L553 533 Z
      M604 454 L612 451 L632 508 L622 511 Z
      M626 448 L632 446 L652 502 L645 504 Z
      M645 442 L652 440 L670 497 L664 499 Z
      M663 436 L673 433 L688 493 L681 495 Z
      M697 449 L719 443 L729 482 L701 490 Z
      M723 429 L730 427 L746 477 L740 479 Z
      M744 422 L748 421 L765 472 L758 474 Z
      M761 417 L766 415 L779 467 L775 469 Z
      M778 413 L784 411 L793 463 L789 464 Z
      M791 385 L849 376 L849 449 L802 461 Z
      M457 597 L472 603 L485 666 L475 666 Z
      M431 588 L440 592 L458 666 L449 666 Z
      M401 572 L409 578 L429 657 L418 640 Z
      M1200 538 L1190 540 L1171 550 L1170 531 L1157 623 L1144 622 L1145 631
      L1138 666 L1200 666 Z`,
  },
};

class RoomPreview {
  constructor(canvas, image) {
    this.canvas = canvas;
    this.image = image;
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    this.context = canvas.getContext('2d', { willReadFrequently: true });
    this.context.drawImage(image, 0, 0);
    this.original = this.context.getImageData(0, 0, canvas.width, canvas.height);
    this.output = this.context.createImageData(canvas.width, canvas.height);
    this.regions = this.buildRegions();
  }

  buildRegions() {
    const { width, height } = this.canvas;
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = width;
    maskCanvas.height = height;
    const context = maskCanvas.getContext('2d', { willReadFrequently: true });
    const xScale = width / roomWidth;
    const yScale = height / roomHeight;

    return Object.fromEntries(Object.entries(roomMasks).map(([id, { outline, reference }]) => {
      context.resetTransform();
      context.clearRect(0, 0, width, height);
      context.scale(xScale, yScale);
      context.fill(new Path2D(outline), 'evenodd');
      const mask = context.getImageData(0, 0, width, height).data;
      const pixels = [];
      const alpha = [];
      for (let p = 3; p < mask.length; p += 4) {
        if (mask[p]) {
          pixels.push(p - 3);
          alpha.push(mask[p]);
        }
      }
      return [id, { reference, pixels: Uint32Array.from(pixels), alpha: Uint8Array.from(alpha) }];
    }));
  }

  render(finishes, original) {
    if (original) {
      this.context.putImageData(this.original, 0, 0);
      return;
    }

    const source = this.original.data;
    const result = this.output.data;
    result.set(source);

    for (const [id, finish] of Object.entries(finishes)) {
      if (finish.original) continue;
      const { pixels, alpha, reference } = this.regions[id];
      const target = finish.hex.match(/[\da-f]{2}/gi).map(value => parseInt(value, 16));
      const ratios = target.map((value, index) => value / reference[index]);
      const isCabinet = id.endsWith('cabinets');
      const isCounter = id.endsWith('counter');
      const referenceLight = luminance(...reference);
      const maxShade = 255 / Math.max(...target);

      for (let i = 0; i < pixels.length; i++) {
        const p = pixels[i];
        let strength = alpha[i] / 255;
        const light = luminance(source[p], source[p + 1], source[p + 2]);
        // Let knobs, deep seams, and reflected highlights retain more of the source.
        if (id !== 'hardwood') strength *= Math.min(1, Math.max(.14, (light - 39) / 71));
        // A common shade multiplier keeps the cabinet color consistent across each face.
        const shade = Math.min(maxShade, 1 + (light / referenceLight - 1) * .75);
        const sheen = isCounter ? Math.max(0, light - 220) * .33 : 0;
        for (let c = 0; c < 3; c++) {
          const value = source[p + c];
          const shaded = isCabinet ? target[c] * shade : value * ratios[c] + sheen;
          result[p + c] = value + (shaded - value) * strength;
        }
      }
    }

    this.context.putImageData(this.output, 0, 0);
  }
}
