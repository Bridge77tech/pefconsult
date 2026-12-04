import { Injectable } from '@angular/core';
import coursesData from '../../../data/courses.json';

export interface CourseButton {
  label: string;
  icon: string;
  action: string;
  type?: string;
}

export interface CourseOutcomeItem {
  icon: string;
  title: string;
  description: string;
}

export interface CourseAttendeeItem {
  role: string;
  description: string;
}

export interface CourseTestimonialItem {
  quote: string;
  name: string;
  role: string;
  location: string;
}

export interface CourseOtherProgram {
  category: string;
  label: string;
  path: string;
}

/** Course types share one page design; each type has its own colour theme. */
export type CourseType =
  | 'enterprise-operational-risk'
  | 'corporate-governance'
  | 'strategy-performance'
  | 'it-governance-audit';

/** Colours that change per course type (from the Figma course frames). */
export interface CourseTheme {
  bannerBg: string;
  pillBg: string;
  pillText: string;
  circleLight: string;
  circleDark: string;
  cardBg: string;
  /** Who Should Attend cards (Figma tints them slightly differently from the outcome cards). */
  attendCardBg: string;
  /** Section labels, card titles, buttons, testimonial names and button icons. */
  accent: string;
  accentHover: string;
  /** Outline-button hover fill. */
  accentSoft: string;
  testimonialBg: string;
  transformBg: string;
  /** Who Should Attend glyph, tinted to the theme. */
  personIcon: string;
  /** Folder holding this theme's outcome icons (principles, gap-analysis, assessment, improvement). */
  iconDir: string;
}

export const COURSE_THEMES: Record<CourseType, CourseTheme> = {
  'enterprise-operational-risk': {
    bannerBg: '#955D09',
    pillBg: '#F0EADA',
    pillText: '#955D09',
    circleLight: '#E5BDAB',
    circleDark: '#6D3700',
    cardBg: 'rgba(245, 245, 225, 0.45)',
    attendCardBg: 'rgba(245, 245, 225, 0.45)',
    accent: '#955D09',
    accentHover: '#BE9250',
    accentSoft: '#F5E5CB',
    testimonialBg: '#F4EDCB',
    transformBg: 'rgba(224, 218, 201, 0.15)',
    personIcon: 'assets/course/person.png',
    iconDir: 'assets/course',
  },
  'corporate-governance': {
    bannerBg: '#95095F',
    pillBg: '#F0DAEC',
    pillText: '#95097B',
    circleLight: '#E5ABC7',
    circleDark: '#6D0049',
    cardBg: 'rgba(241, 225, 245, 0.45)',
    attendCardBg: 'rgba(245, 225, 242, 0.45)',
    accent: '#95097B',
    accentHover: '#B8509F',
    accentSoft: '#F5E1F0',
    testimonialBg: '#F4CBED',
    transformBg: 'rgba(224, 201, 220, 0.15)',
    personIcon: 'assets/course/governance/person.png',
    iconDir: 'assets/course/governance',
  },
  // No Figma course frame for this programme: every Board Evaluation colour hue-rotated onto
  // the programme's Services green (#099533), keeping lightness and saturation.
  'strategy-performance': {
    bannerBg: '#099533',
    pillBg: '#DAF0DC',
    pillText: '#099533',
    circleLight: '#ABE5C4',
    circleDark: '#006D1B',
    cardBg: 'rgba(231, 245, 225, 0.45)',
    attendCardBg: 'rgba(225, 245, 226, 0.45)',
    accent: '#099533',
    accentHover: '#50B860',
    accentSoft: '#E1F5E4',
    testimonialBg: '#CBF4CE',
    transformBg: 'rgba(201, 224, 203, 0.15)',
    personIcon: 'assets/course/strategy/person.png',
    iconDir: 'assets/course/strategy',
  },
  // No Figma course frame for this programme: Board Evaluation colours re-hued to the
  // programme's Services olive (#749509), keeping their lightness and saturation.
  'it-governance-audit': {
    bannerBg: '#749509',
    pillBg: '#EBF0DA',
    pillText: '#749509',
    circleLight: '#D7E5AB',
    circleDark: '#536D00',
    cardBg: 'rgba(240, 245, 225, 0.45)',
    attendCardBg: 'rgba(240, 245, 225, 0.45)',
    accent: '#749509',
    accentHover: '#9FB850',
    accentSoft: '#F0F5E1',
    testimonialBg: '#EAF4CB',
    transformBg: 'rgba(219, 224, 201, 0.15)',
    personIcon: 'assets/course/it-governance/person.png',
    iconDir: 'assets/course/it-governance',
  },
};

export interface CourseData {
  id: string;
  title: string;
  route: string;
  category: string;
  type: CourseType;
  hero: {
    pageTitle: string;
    subtitle: string;
    buttons: CourseButton[];
  };
  overview: {
    badge: string;
    heading: string;
    description: string;
    duration: string;
    level: string;
  };
  expectedOutcomes: {
    sectionLabel: string;
    description: string;
    items: CourseOutcomeItem[];
  };
  whoShouldAttend: {
    sectionLabel: string;
    description: string;
    items: CourseAttendeeItem[];
  };
  testimonials: {
    sectionLabel: string;
    description: string;
    items: CourseTestimonialItem[];
  };
  readyToTransform: {
    heading: string;
    description: string;
    buttons: CourseButton[];
  };
  downloadModal: {
    heading: string;
    body: string;
    secondaryText: string;
    ctaLabel: string;
  };
  otherPrograms: CourseOtherProgram[];
}

export interface CourseBrowseItem {
  category: string;
  label: string;
  path: string;
  active?: boolean;
}

@Injectable({ providedIn: 'root' })
export class CourseDataService {
  private readonly courses = coursesData.courses as CourseData[];

  getCourseById(id: string): CourseData | null {
    return this.courses.find(c => c.id === id) ?? null;
  }

  getTheme(course: CourseData): CourseTheme {
    return COURSE_THEMES[course.type] ?? COURSE_THEMES['enterprise-operational-risk'];
  }

  /** Courses in the same programme as the current one, which is flagged (Figma highlights it). */
  getBrowseList(currentId: string): CourseBrowseItem[] {
    const current = this.getCourseById(currentId);
    return this.courses
      .filter(c => c.type === current?.type)
      .map(c => ({
        category: c.category,
        label: c.title,
        path: c.route,
        active: c.id === currentId,
      }));
  }

}
