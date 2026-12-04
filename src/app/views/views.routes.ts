import { Routes } from "@angular/router";
import { Home } from "./home/home";
import { About } from "./about/about";
import { Services } from "./services/services";
import { Course } from "./course/course";

export const viewsRoutes: Routes = [
    // Home
    {
        path: 'home',
        component: Home,
        data: {title: 'home'}
    },

    // redirect to home page
    {
        path: '',
        redirectTo: 'home',
        pathMatch: "full",
    },

    {
        path: 'services',
        component: Services,
        data: {title: 'services'}
    },

    {
        path: 'about',
        component: About,
        data: {title: 'about'}
    },

    {
        path: 'enterprise-risk-management',
        component: Course,
        data: {title: 'Enterprise Risk Management', courseId: 'enterprise-risk-management'}
    },

    {
        path: 'credit-risk-management',
        component: Course,
        data: {title: 'Credit Risk Management', courseId: 'credit-risk-management'}
    },

    {
        path: 'fraud-risk-management',
        component: Course,
        data: {title: 'Fraud Risk Management', courseId: 'fraud-risk-management'}
    },

    {
        path: 'operational-risk-management',
        component: Course,
        data: {title: 'Operational Risk Management Framework', courseId: 'operational-risk-management'}
    },

    {
        path: 'business-continuity-management',
        component: Course,
        data: {title: 'Business Continuity Management', courseId: 'business-continuity-management'}
    },

    // Corporate Governance & Board Effectiveness
    {
        path: 'board-evaluation',
        component: Course,
        data: {title: 'Board Evaluation', courseId: 'board-evaluation'}
    },

    {
        path: 'governance-risk-compliance',
        component: Course,
        data: {title: 'Governance, Risk & Compliance', courseId: 'governance-risk-compliance'}
    },

    {
        path: 'corporate-governance-role-of-directors',
        component: Course,
        data: {title: 'Corporate Governance & Role of Directors', courseId: 'corporate-governance-role-of-directors'}
    },

    {
        path: 'corporate-governance-training-bank-directors',
        component: Course,
        data: {title: 'Corporate Governance Training for Bank Directors', courseId: 'corporate-governance-training-bank-directors'}
    },

    {
        path: 'risk-culture-governance-balanced-incentives',
        component: Course,
        data: {title: 'Risk Culture, Risk Governance & Balanced Incentives', courseId: 'risk-culture-governance-balanced-incentives'}
    },

    {
        path: 'environment-social-governance-framework',
        component: Course,
        data: {title: 'Environmental, Social & Governance Framework', courseId: 'environment-social-governance-framework'}
    },

    {
        path: 'combined-assurance-framework',
        component: Course,
        data: {title: 'Combined Assurance Framework', courseId: 'combined-assurance-framework'}
    },

    // Strategy & Organized Performance
    {
        path: 'exploring-strategy',
        component: Course,
        data: {title: 'Exploring Strategy', courseId: 'exploring-strategy'}
    },

    {
        path: 'competitive-growth-strategies',
        component: Course,
        data: {title: 'Competitive & Growth Strategies', courseId: 'competitive-growth-strategies'}
    },

    {
        path: 'sustainable-financing',
        component: Course,
        data: {title: 'Sustainable Financing', courseId: 'sustainable-financing'}
    },

    {
        path: 'strategy-formulation-implementation',
        component: Course,
        data: {title: 'Strategy Formulation & Implementation', courseId: 'strategy-formulation-implementation'}
    },

    {
        path: 'framework-monitoring-evaluation',
        component: Course,
        data: {title: 'Framework for Monitoring & Evaluation', courseId: 'framework-monitoring-evaluation'}
    },

    // Information Systems, IT Governance and Audit
    {
        path: 'risk-management-frameworks-information-systems',
        component: Course,
        data: {title: 'Risk Management Framework for Information Systems', courseId: 'risk-management-frameworks-information-systems'}
    },

    {
        path: 'information-systems-risk-management',
        component: Course,
        data: {title: 'Information Systems Risk Management', courseId: 'information-systems-risk-management'}
    },

    {
        path: 'information-technology-governance',
        component: Course,
        data: {title: 'Information Technology Governance', courseId: 'information-technology-governance'}
    },

    {
        path: 'information-technology-general-controls',
        component: Course,
        data: {title: 'Information Technology General Controls', courseId: 'information-technology-general-controls'}
    },

    {
        path: 'auditing-information-technology-projects',
        component: Course,
        data: {title: 'Auditing Information Technology Projects', courseId: 'auditing-information-technology-projects'}
    },

    {
        path: 'auditing-information-technology',
        component: Course,
        data: {title: 'Auditing Information Technology', courseId: 'auditing-information-technology'}
    },

    {
        path: 'internal-audit-process',
        component: Course,
        data: {title: 'Internal Audit Process', courseId: 'internal-audit-process'}
    },

];
