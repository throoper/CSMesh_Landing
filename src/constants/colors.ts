/**
 * Streamlined Color System for CS Mesh
 *
 * This color palette has been optimized for B2B applications following
 * best practices from leading platforms like Salesforce, Notion, and Linear.
 *
 * Total colors: 10 (reduced from 25+)
 */

export const colors = {
  // Brand Color (1)
  primary: '#4F46E5', // Indigo - Main brand color for all interactive elements

  // Neutral Scale (4) - Provides clear hierarchy
  gray: {
    900: '#1E293B', // Headings, primary text
    600: '#64748B', // Secondary text, metadata, timestamps
    400: '#94A3B8', // Disabled states, placeholder text
    200: '#E2E8F0', // Borders, dividers, subtle backgrounds
  },

  // Semantic Colors (3) - Status and feedback
  semantic: {
    success: '#10B981', // Positive states, healthy metrics
    warning: '#F59E0B', // Caution, medium priority, ratings
    error: '#EF4444',   // Errors, high priority, critical alerts
  },

  // Base Colors (2)
  white: '#FFFFFF',
  background: '#FAFBFC', // Subtle off-white for page backgrounds
};

/**
 * Color Usage Guidelines:
 *
 * INTERACTIVE ELEMENTS:
 * - Default: colors.primary
 * - Hover: colors.primary with opacity 0.9
 * - Active: colors.primary with opacity 0.8
 * - Disabled: colors.gray[400]
 *
 * TEXT HIERARCHY:
 * - Headings (H1-H3): colors.gray[900]
 * - Body text: colors.gray[900] with opacity 0.87
 * - Secondary text: colors.gray[600]
 * - Disabled text: colors.gray[400]
 *
 * BACKGROUNDS:
 * - Page background: colors.background
 * - Card/Section background: colors.white
 * - Hover states: colors.gray[200] with opacity 0.3
 *
 * STATUS INDICATORS:
 * - Success/Healthy: colors.semantic.success
 * - Warning/Attention: colors.semantic.warning
 * - Error/Critical: colors.semantic.error
 */

// Alpha variations for common use cases
export const alphaColors = {
  primary: {
    5: `${colors.primary}0D`,   // 5% - Subtle backgrounds
    10: `${colors.primary}1A`,  // 10% - Light backgrounds
    20: `${colors.primary}33`,  // 20% - Hover states
    30: `${colors.primary}4D`,  // 30% - Active states
  },
  gray: {
    5: `${colors.gray[200]}0D`,   // 5% - Very subtle backgrounds
    10: `${colors.gray[200]}1A`,  // 10% - Light dividers
    30: `${colors.gray[200]}4D`,  // 30% - Hover overlays
  },
  semantic: {
    success10: `${colors.semantic.success}1A`, // Light success backgrounds
    warning10: `${colors.semantic.warning}1A`, // Light warning backgrounds
    error10: `${colors.semantic.error}1A`,     // Light error backgrounds
  }
};
