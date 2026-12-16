import { Component } from '@angular/core';

// Two meshing gears with 10 and 7 teeth: the small one makes 10/7 turns per turn of the large one.
@Component({
  imports: [],
  selector: 'app-gears-icon',
  styles: `
    :host {
      display: block;
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .gear {
      transform-box: fill-box;
      transform-origin: center;
      animation: 10s linear infinite;
    }

    .gear--large {
      animation-name: gears-icon-spin;
    }

    .gear--small {
      animation-name: gears-icon-spin-reverse;
    }

    @keyframes gears-icon-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes gears-icon-spin-reverse {
      to {
        transform: rotate(-514.29deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .gear {
        animation: none;
      }
    }
  `,
  template: `
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      fill-rule="evenodd"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(37.6 37.6) rotate(45)">
        <g class="gear gear--large">
          <path
            d="M21.49 -4.71L32.4 -1.73A32.45 32.45 0 0 1 32.4 1.73L21.49 4.71A22 22 0 0 1 20.16 8.82L27.23 17.65A32.45 32.45 0 0 1 25.2 20.44L14.61 16.45A22 22 0 0 1 11.12 18.98L11.66 30.28A32.45 32.45 0 0 1 8.37 31.35L2.16 21.89A22 22 0 0 1 -2.16 21.89L-8.37 31.35A32.45 32.45 0 0 1 -11.66 30.28L-11.12 18.98A22 22 0 0 1 -14.61 16.45L-25.2 20.44A32.45 32.45 0 0 1 -27.23 17.65L-20.16 8.82A22 22 0 0 1 -21.49 4.71L-32.4 1.73A32.45 32.45 0 0 1 -32.4 -1.73L-21.49 -4.71A22 22 0 0 1 -20.16 -8.82L-27.23 -17.65A32.45 32.45 0 0 1 -25.2 -20.44L-14.61 -16.45A22 22 0 0 1 -11.12 -18.98L-11.66 -30.28A32.45 32.45 0 0 1 -8.37 -31.35L-2.16 -21.89A22 22 0 0 1 2.16 -21.89L8.37 -31.35A32.45 32.45 0 0 1 11.66 -30.28L11.12 -18.98A22 22 0 0 1 14.61 -16.45L25.2 -20.44A32.45 32.45 0 0 1 27.23 -17.65L20.16 -8.82A22 22 0 0 1 21.49 -4.71ZM7.48 0A7.48 7.48 0 1 0 -7.48 0A7.48 7.48 0 1 0 7.48 0Z"
          />
        </g>
      </g>
      <g transform="translate(70.65 70.65) rotate(250.71)">
        <g class="gear gear--small">
          <path
            d="M12.94 -4.66L24.14 -1.73A24.2 24.2 0 0 1 24.14 1.73L12.94 4.66A13.75 13.75 0 0 1 11.71 7.21L16.4 17.8A24.2 24.2 0 0 1 13.7 19.95L4.42 13.02A13.75 13.75 0 0 1 1.66 13.65L-3.69 23.92A24.2 24.2 0 0 1 -7.05 23.15L-7.42 11.58A13.75 13.75 0 0 1 -9.64 9.81L-21 12.03A24.2 24.2 0 0 1 -22.5 8.92L-13.68 1.42A13.75 13.75 0 0 1 -13.68 -1.42L-22.5 -8.92A24.2 24.2 0 0 1 -21 -12.03L-9.64 -9.81A13.75 13.75 0 0 1 -7.42 -11.58L-7.05 -23.15A24.2 24.2 0 0 1 -3.69 -23.92L1.66 -13.65A13.75 13.75 0 0 1 4.42 -13.02L13.7 -19.95A24.2 24.2 0 0 1 16.4 -17.8L11.71 -7.21A13.75 13.75 0 0 1 12.94 -4.66ZM4.68 0A4.68 4.68 0 1 0 -4.68 0A4.68 4.68 0 1 0 4.68 0Z"
          />
        </g>
      </g>
    </svg>
  `,
})
export class GearsIcon {}
