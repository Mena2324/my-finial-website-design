import { EntryState, FolioEntry, SectionId } from '../types/folio';

export const HERO_PORTRAIT_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDeJ8HaFE2JsTSo7ttHL1sLchEO6P-8dQUXWeWmiK7Q8DbLFxPtv8N4GbS0bPtrbjZ4B6K7zKYZIZrMH7Jbb2tgAZn4ZZYErK8GaJMFhxUXr0HoT3j2uZ6WQ6bX8a4Yg9DYafAlzgFQdLbtPTxrNDGPmZ9qG_zSORAqbwZAkhZVgHOAehyYMgnXR4QbMvMuZCnWIZnX0k72GLi8Z6u8JhrLxbWP-thD7TvTQVy7c68A-zJvN03smHjfk7602R0';

export const DEFAULT_POSTER_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrB_Flj63JLRiBUwsXpqJ67d2CwVVEeU2xJ16Vx3vshGP8vpqegpEkxWgCMtYaasWqQWMJ2NMel0CVa2E4wqd4dtTGItKn0UsuTIWNF0lyX_Aj5F9eDdHwFHKV6sSWoSvJ_8fIvy-DzTkoOT5jw_YkdRbOMjIYqDvl7QiZ5tPtjrb4mZMibe65zGj6H2rlw_Y2NAtCrkpkDT8s_IOG_wrZM4n3fDFA2dmC06nkW_B12N9BMminFYlRjXoX1xQJ2T';

const UNI_FPGA_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrA3snJgNLAlDijhUvZ6Y4iCyXHu-w6EMi8J57-fbEDCveU9Aj6kUXyiUpByAepoz31g_w8KJl872iA_-vnZdo9jYsWgaH9EEfjQ0Y5_jOa-gxAkeuUCULmhGrP8V2NVQu2Fdbkgn5UTfS3OmZMp8tK_muUZmHXP7dkoaY1jpi2MpYJV46-tS5nqpCKT6cLhIgvioTR-5QNqQzdI6ZoqWDaLYfPs6hneXMCJR-H0xKx3UWjAEKeiUZ2S';

const PERSONAL_CLI_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAZL7OlZYwiXjbUR2BstoKSdFYg1o3ZG3eT23k3A5fcTNa4QN4L0YpnT5nDX4WjVukZvZKOVflQeHIIoFNRzPuQ-G-juWD4xtLG_Om0g09dLw_RIp0bdagae3s8FFbK7DAmjfN7svQKh2cNPMtnvvhkWTYqkzBGd3gpSbZDidoNRCTIt3KJdCUzHd36aO37hmO_tv-3xwQ8ZLKRnHTq9NP1p43q9MM58xQl2qAWpc_mBOz9DDataryBAM9wdA';

const COMP_CERT_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCk9LP9eSLfcfvluviuBUimaWCQ_jVDZQ6wqWN9DnPr_yVShygr19K0QKnWcnyZ9gTeEeEHqcLf-TxMFdmVqrlvxx-YMcePDMeV8MHs0oiJcWXXGL29wr8IShD8N1SaIKZl9_LX-pqztaQh6gg1277xtYt1DslNuqoCIHtp6biEqgGqXQ1HTH7ldB9WhDc7fiLrpGcF7OWq_of-ZvQ1C83o_ZUAnMNqpsg2WO8uUA80hvLK1gr8a_SuWDAYBA';

const EXP_MOTO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBp7PQ-B00QAMGkdsjtF3jY6qllhl3E_fQbzbEBymfOxQh-GXZsoqrK3yHv76I3p7H8sqN-r4ilBFo562jDN2sSjKYi6nAQI5XWSLuUFlv9BNZABny2zTjLqVyGNgfwn35a5gRU2mcA_QoYqKZ3Bw8UHfQIV2NzKfGpJKRwB3YhAE5I0_lx9ryk9Jd9fRganFoUTFFfclNGPtODpAEtbeY0_fnm21_-DzwHdw3853V4CTpaF6N5q9saTFMC8w';

const EXP_ARCHERY_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCdAZuKIO8nfjh6rjDxeySvDW0ij0rcgFlCXudhVtHZdfsdcXoPqq3yh8WIU_NQT8dx0jOG8ZWtnba6uJJdG8ZvhfweHFVeOvWhKMxJ4VG1LCJN1UCXactaNRJnn1uReS8bg3NR3t5ARBScAu3gOsa_sCGgbgwmqsxGx7-Hl1HR0FpYQpd5DmnA5JZDcDxg0BT9_0xIQ1kuPW-06byGaHESUs7T7T172YeGDOVvsH7COuaVzoix-yE-whni';

export const SECTION_LABELS: Record<SectionId, string> = {
  uni: 'Uni Project',
  personal: 'Personal Project',
  competitions: 'Competition',
  motorbike: 'Motorbike',
  archery: 'Archery',
};

export const INITIAL_ENTRIES: FolioEntry[] = [
  {
    id: 'uni-rover',
    section: 'uni',
    categoryLabel: 'Uni Project',
    title: 'Autonomous LiDAR Rover',
    period: 'Oct – Dec 2025',
    year: '2025',
    state: 'Completed',
    rating: 4.8,
    rateNote: 'Learned PID tuning under tight battery weight limits.',
    poster: DEFAULT_POSTER_URL,
    youtubeUrl: 'https://youtu.be/dQw4w9WgXcQ',
    describe:
      'Four-wheeled SLAM rover built for the junior mechatronics capstone using ROS 2 and an STM32 motor controller.',
    problem:
      'Wheel slip on smooth lab tiles caused odometry drift and oscillatory turns during tight corridor runs.',
    solution:
      'Fused wheel encoders with a 6-axis IMU via an Extended Kalman Filter and tuned anti-windup PID loops.',
    comments: [
      {
        author: 'Prof. Tan',
        date: 'Dec 18, 2025',
        text: 'Clean EKF covariance tuning—great stability on the final corridor demo.',
      },
    ],
  },
  {
    id: 'uni-fpga',
    section: 'uni',
    categoryLabel: 'Uni Project',
    title: 'FPGA Polyphonic Audio Synth',
    period: 'Jan – Mar 2026',
    year: '2026',
    state: 'In Progress',
    rating: 4.5,
    rateNote: 'Solving DAC clock jitter on custom 4-layer PCB.',
    poster: UNI_FPGA_URL,
    youtubeUrl: 'https://youtu.be/ysz5S6PUM-U',
    describe:
      'Verilog wavetable synthesizer running on an Artix-7 FPGA with hardware envelope generators and rotary encoders.',
    problem:
      'I2S bit-clock phase noise introduced audible high-frequency hiss above 12 kHz.',
    solution:
      'Isolated the analog DAC ground plane and routed a dedicated PLL clock buffer with series damping.',
    comments: [
      {
        author: 'Mei Lin',
        date: 'Mar 04, 2026',
        text: 'The rotary filter sweep sounds super warm now!',
      },
    ],
  },
  {
    id: 'uni-arm',
    section: 'uni',
    categoryLabel: 'Uni Project',
    title: '6-DOF Kinematics Arm',
    period: 'Feb – May 2025',
    year: '2025',
    state: 'Completed',
    rating: 4.3,
    rateNote: 'Inverse kinematics solver runs at 200 Hz.',
    poster: DEFAULT_POSTER_URL,
    youtubeUrl: '',
    describe:
      'Desktop 3D-printed robotic arm with closed-loop stepper drivers for pick-and-place lab sorting.',
    problem: 'Backlash in planetary gearboxes caused 4 mm end-effector overshoot.',
    solution:
      'Added dual optical encoders on the wrist joints and implemented backlash compensation in firmware.',
    comments: [],
  },
  {
    id: 'uni-bms',
    section: 'uni',
    categoryLabel: 'Uni Project',
    title: 'Smart 4S Battery Monitor',
    period: 'Sep – Nov 2024',
    year: '2024',
    state: 'Completed',
    rating: 4.1,
    rateNote: 'Solid over-current cutoff, needs smaller enclosure.',
    poster: UNI_FPGA_URL,
    youtubeUrl: '',
    describe:
      'CAN-bus battery management board tracking per-cell voltage, temperature, and state-of-charge.',
    problem:
      'MOSFET switching transients tripped false short-circuit faults under motor startup.',
    solution:
      'Added a 150 us hardware blanking filter and snubber network across the sense resistor.',
    comments: [],
  },
  {
    id: 'uni-vision',
    section: 'uni',
    categoryLabel: 'Uni Project',
    title: 'Edge Defect Inspector',
    period: 'Apr – Jun 2025',
    year: '2025',
    state: 'Completed',
    rating: 4.6,
    rateNote: '96.4% precision on solder bridge detection.',
    poster: UNI_FPGA_URL,
    youtubeUrl: '',
    describe:
      'Jetson Orin Nano camera rig classifying PCB solder defects in real time on a mini conveyor.',
    problem:
      'Specular reflections on shiny solder pads confused the baseline segmentation model.',
    solution:
      'Built a diffused dome ring light and trained with polarized exposure brackets.',
    comments: [],
  },
  {
    id: 'uni-wind',
    section: 'uni',
    categoryLabel: 'Uni Project',
    title: 'Micro Wind Tunnel Rig',
    period: 'Jan – Apr 2024',
    year: '2024',
    state: 'Completed',
    rating: 3.9,
    rateNote: 'Good Pitot calibration, fan noise was loud.',
    poster: DEFAULT_POSTER_URL,
    youtubeUrl: '',
    describe:
      'Benchtop subsonic wind tunnel with differential pressure sensors for airfoil lift/drag testing.',
    problem: 'Turbulent swirl from the intake fan skewed angle-of-attack readings.',
    solution: '3D-printed a 40 mm honeycomb flow straightener and fine mesh screen.',
    comments: [],
  },
  {
    id: 'pers-diary',
    section: 'personal',
    categoryLabel: 'Personal Project',
    title: 'Local-First Lab Notebook CLI',
    period: 'Feb 2026',
    year: '2026',
    state: 'Completed',
    rating: 4.9,
    rateNote: 'Use this every day for bench measurements.',
    poster: PERSONAL_CLI_URL,
    youtubeUrl: 'https://youtu.be/ysz5S6PUM-U',
    describe:
      'Fast Rust CLI that logs hardware test runs, timestamps oscilloscope screenshots, and exports Markdown.',
    problem:
      'Scattered lab notes across sticky notes and phone photos made debugging regressions painful.',
    solution:
      'Created a single-command capture workflow with git-backed daily logs.',
    comments: [
      {
        author: 'Kenji',
        date: 'Feb 20, 2026',
        text: 'The screenshot auto-tagging saved me hours during finals.',
      },
    ],
  },
  {
    id: 'pers-keeb',
    section: 'personal',
    categoryLabel: 'Personal Project',
    title: 'Split Ortho Mechanical Keyboard',
    period: 'Nov 2025',
    year: '2025',
    state: 'Completed',
    rating: 4.7,
    rateNote: 'Took 2 weeks to relearn typing, worth it.',
    poster: PERSONAL_CLI_URL,
    youtubeUrl: '',
    describe:
      'Wireless ZMK split keyboard with custom tenting pucks and low-profile tactile switches.',
    problem: 'BLE connection dropped whenever the desk lamp ballast turned on.',
    solution:
      'Rerouted the nRF52840 antenna keep-out zone and bumped TX power to +4 dBm.',
    comments: [],
  },
  {
    id: 'comp-drone',
    section: 'competitions',
    categoryLabel: 'Competition',
    title: 'National Autonomous Drone Cup',
    period: 'Aug 2025',
    year: '2025',
    state: 'Awarded',
    rating: 5.0,
    rateNote: '1st Place — zero gate collisions in finals.',
    poster: COMP_CERT_URL,
    youtubeUrl: 'https://youtu.be/dQw4w9WgXcQ',
    describe:
      'Custom 5-inch carbon quadcopter navigating color-coded indoor gates using optical flow and monocular vision.',
    problem:
      'Arena stage spotlights washed out gate HSV thresholds during the afternoon heat.',
    solution:
      'Switched to adaptive LAB color space thresholding and exposed an automatic gain cap.',
    comments: [
      {
        author: 'Rina',
        date: 'Aug 29, 2025',
        text: 'Watching that final lap live was unreal!',
      },
    ],
  },
  {
    id: 'comp-hack',
    section: 'competitions',
    categoryLabel: 'Competition',
    title: 'GridFlex Energy Hackathon',
    period: 'Mar 2025',
    year: '2025',
    state: 'Awarded',
    rating: 4.6,
    rateNote: 'Best Hardware Hack in 36 hours.',
    poster: COMP_CERT_URL,
    youtubeUrl: '',
    describe:
      'Smart relay node that shifts dorm mini-fridge compressor cycles away from peak tariff windows.',
    problem: 'Compressor inrush current welded our first 10A mechanical relay.',
    solution: 'Swapped to a zero-crossing solid-state relay with thermal heatsink.',
    comments: [],
  },
  {
    id: 'exp-moto-1',
    section: 'motorbike',
    categoryLabel: 'Motorbike',
    title: 'Coastal Mountain Loop (320 km)',
    period: 'May 2026',
    year: '2026',
    state: 'Logged',
    rating: 4.8,
    rateNote: 'Crisp morning fog and smooth hairpin lines.',
    poster: EXP_MOTO_URL,
    youtubeUrl: 'https://youtu.be/ysz5S6PUM-U',
    describe:
      'Dawn-to-dusk solo ride along the coastal ridge road testing new touring tires and suspension preload.',
    problem:
      'Clutch cable stretched mid-climb, making downshifts stiff into tight switchbacks.',
    solution:
      'Adjusted barrel free-play at the summit turnout and lubricated the pivot.',
    comments: [],
  },
  {
    id: 'exp-moto-2',
    section: 'motorbike',
    categoryLabel: 'Motorbike',
    title: 'Valve Clearance & Carb Sync',
    period: 'Jan 2026',
    year: '2026',
    state: 'Completed',
    rating: 4.5,
    rateNote: 'Idle settled right at 1,250 RPM.',
    poster: EXP_MOTO_URL,
    youtubeUrl: '',
    describe:
      'Weekend garage maintenance session checking intake/exhaust shims and balancing twin carbs.',
    problem: 'Cold-start hesitation below 3,000 RPM on chilly mornings.',
    solution:
      'Replaced cracked vacuum boot and synchronized throttle plates with a DIY manometer.',
    comments: [],
  },
  {
    id: 'exp-moto-3',
    section: 'motorbike',
    categoryLabel: 'Motorbike',
    title: 'Rainy Night Commute Log',
    period: 'Nov 2025',
    year: '2025',
    state: 'Logged',
    rating: 4.0,
    rateNote: 'Pinlock visor insert is mandatory.',
    poster: EXP_MOTO_URL,
    youtubeUrl: '',
    describe:
      'Testing waterproof riding gear and auxiliary LED fog lights during heavy monsoon rain.',
    problem: 'Visor misted at every red light.',
    solution: 'Installed an anti-fog Pinlock lens and adjusted chin vent airflow.',
    comments: [],
  },
  {
    id: 'exp-arch-1',
    section: 'archery',
    categoryLabel: 'Archery',
    title: '70m Outdoor Recurve Tuning',
    period: 'Apr 2026',
    year: '2026',
    state: 'Logged',
    rating: 4.7,
    rateNote: 'Tightened 6-arrow group to 18 cm.',
    poster: EXP_ARCHERY_URL,
    youtubeUrl: '',
    describe:
      'Sunday morning bare-shaft tuning session dialing in plunger tension and brace height at 70 meters.',
    problem:
      'Crosswind gusts pushed bare shafts 15 cm left of fletched groups.',
    solution:
      'Stiffened plunger spring half a turn and timed release between gusts.',
    comments: [],
  },
  {
    id: 'exp-arch-2',
    section: 'archery',
    categoryLabel: 'Archery',
    title: 'Inter-Uni Indoor 18m Qualifier',
    period: 'Dec 2025',
    year: '2025',
    state: 'Completed',
    rating: 4.4,
    rateNote: 'Scored 548/600 — personal best.',
    poster: EXP_ARCHERY_URL,
    youtubeUrl: '',
    describe: '60-arrow indoor qualification round under competition whistle timing.',
    problem: 'Target panic crept in during the final two ends.',
    solution: 'Reset shot routine to a strict 3-second clicker expansion count.',
    comments: [],
  },
  {
    id: 'exp-arch-3',
    section: 'archery',
    categoryLabel: 'Archery',
    title: 'Custom Flemish String Build',
    period: 'Sep 2025',
    year: '2025',
    state: 'Completed',
    rating: 4.6,
    rateNote: 'Quiet release with beaver-puff silencers.',
    poster: EXP_ARCHERY_URL,
    youtubeUrl: '',
    describe:
      'Hand-twisted 16-strand D97 bowstring with served center nocking points.',
    problem: 'Initial brace height crept down 4 mm after 50 shots.',
    solution:
      'Pre-stretched the string overnight under 40 lb load and added 6 twists.',
    comments: [],
  },
];

export function parseYouTubeId(url: string): string {
  if (!url) return '';
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : '';
}

export function stateBadgeClass(state: EntryState): string {
  if (state === 'Awarded') return 'bg-tertiary text-on-tertiary';
  if (state === 'In Progress') return 'bg-secondary-container text-on-secondary-container';
  if (state === 'Logged') return 'bg-tertiary-container text-on-tertiary-container';
  return 'bg-primary-container text-on-primary-container';
}
