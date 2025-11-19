import React from 'react';
import { Box, Container, Typography, Button, styled } from '@mui/material';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import WorkflowDiagram from '../components/WorkflowDiagram';

const features = [
  {
    title: 'Smart Task Extraction',
    description: 'AI identifies actionable items vs. discussion, capturing only what matters with accurate context and ownership.'
  },
  {
    title: 'Rich Context & Details',
    description: 'Automatically fills in task descriptions, customer info, priority levels, and relevant links—no manual entry required.'
  },
  {
    title: 'Platform Integration',
    description: 'Works seamlessly with Jira, Monday, Linear, Asana, and your existing project management tools.'
  }
];

const processSteps = [
  {
    number: '1',
    title: 'Record & Transcribe',
    description: 'Connect your call tool (Zoom, Gong, etc.) and we automatically capture every client conversation.'
  },
  {
    number: '2',
    title: 'AI Extraction',
    description: 'Our AI identifies tasks, captures context, assigns owners, and determines priority—all automatically.'
  },
  {
    number: '3',
    title: 'Push to Your Tools',
    description: 'Tasks appear instantly in Jira, Monday, Linear, or whatever platform your team uses.'
  }
];

const FeatureCard = styled(Box)(({ theme }) => ({
  background: 'white',
  padding: theme.spacing(4),
  borderRadius: 12,
  textAlign: 'left',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  border: '1px solid #e5e7eb',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
    borderColor: theme.palette.primary.main
  }
}));

const ProcessStep = styled(Box)(({ theme }) => ({
  background: 'white',
  padding: theme.spacing(4),
  borderRadius: 12,
  textAlign: 'center',
  position: 'relative',
  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
  border: '1px solid #e5e7eb'
}));

const StepNumber = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: -15,
  left: '50%',
  transform: 'translateX(-50%)',
  background: theme.palette.primary.main,
  color: 'white',
  width: 32,
  height: 32,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 600,
  fontSize: '1rem',
  border: '3px solid white'
}));

const LandingPage: React.FC = () => {
  return (
    <Box>
      <Header />

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(180deg, #ffffff 0%, #f9fafb 100%)',
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          pt: 8
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
                  fontWeight: 700,
                  mb: 3,
                  color: 'text.primary',
                  lineHeight: 1.2
                }}
              >
                Stop Turning Client Calls<br />Into Jira Tickets
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  mb: 5,
                  maxWidth: 700,
                  mx: 'auto',
                  color: 'text.secondary',
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  lineHeight: 1.6
                }}
              >
                AI that extracts tasks from your CS calls and pushes them straight to your project management tools—no more post-call busywork.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  component="a"
                  href="https://calendly.com/throop-dave/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    bgcolor: 'primary.main',
                    color: 'white',
                    px: 5,
                    py: 2,
                    borderRadius: '8px',
                    textTransform: 'none',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)'
                    }
                  }}
                >
                  Become a Design Partner
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component="a"
                  href="https://calendly.com/throop-dave/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: 'primary.main',
                    px: 5,
                    py: 2,
                    borderRadius: '8px',
                    textTransform: 'none',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderColor: 'primary.main',
                    '&:hover': {
                      bgcolor: 'primary.50',
                      borderColor: 'primary.dark',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  Request Demo
                </Button>
              </Box>

              {/* Hero Image - Dashboard Screenshot */}
              <Box sx={{ mt: 6 }}>
                <Box
                  component="img"
                  src="/screenshots/dashboard.png"
                  alt="CS Mesh Dashboard - Task Management Interface"
                  sx={{
                    width: '100%',
                    height: 'auto',
                    borderRadius: 3,
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                    border: '1px solid #e5e7eb'
                  }}
                />
              </Box>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* The Problem Section */}
      <Box sx={{ bgcolor: 'white', py: 10 }}>
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="h3"
              align="center"
              sx={{ mb: 4, fontWeight: 700, color: 'text.primary' }}
            >
              The Post-Call Admin Bottleneck
            </Typography>

            {/* Founder Story */}
            <Box
              sx={{
                bgcolor: '#f9fafb',
                p: 4,
                borderRadius: 3,
                mb: 5,
                borderLeft: '4px solid',
                borderColor: 'primary.main'
              }}
            >
              <Typography
                variant="body1"
                sx={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary', fontStyle: 'italic' }}
              >
                "As a CS team lead, I loved working with clients—but I hated spending hours after every call turning notes into tickets. My junior CSMs struggled with what to capture, while my senior team wasted time on admin instead of driving growth. I built CS Mesh so CS teams can focus on what actually matters: their customers."
              </Typography>
            </Box>

            {/* Pain Points */}
            <Box sx={{ display: 'grid', gap: 3 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Typography sx={{ fontSize: '2rem', lineHeight: 1 }}>⏱️</Typography>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Hours Lost to Admin Work
                  </Typography>
                  <Typography color="text.secondary">
                    CSMs spend 5-10 hours per week just turning call notes into actionable tickets
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Typography sx={{ fontSize: '2rem', lineHeight: 1 }}>🤯</Typography>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Junior CSMs Feel Overwhelmed
                  </Typography>
                  <Typography color="text.secondary">
                    It's not clear what's important to capture, leading to missed action items or over-documentation
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Typography sx={{ fontSize: '2rem', lineHeight: 1 }}>🚫</Typography>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Less Time for Strategic Work
                  </Typography>
                  <Typography color="text.secondary">
                    Time spent on tickets means less time building relationships and driving customer outcomes
                  </Typography>
                </Box>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box sx={{ bgcolor: '#f9fafb', py: 10 }} id="how-it-works">
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            align="center"
            sx={{ mb: 3, fontWeight: 700, color: 'text.primary' }}
          >
            Automated Task Creation From Every Call
          </Typography>
          <Typography
            variant="h6"
            align="center"
            sx={{ mb: 8, color: 'text.secondary', maxWidth: 600, mx: 'auto' }}
          >
            From call to ticket in seconds—completely hands-off
          </Typography>

          {/* Workflow Diagram */}
          <Box sx={{ mb: 8 }}>
            <WorkflowDiagram />
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: 'repeat(3, 1fr)'
              },
              gap: 4
            }}
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProcessStep>
                  <StepNumber>{step.number}</StepNumber>
                  <Typography
                    variant="h6"
                    sx={{ mb: 2, mt: 1, fontWeight: 600, color: 'text.primary' }}
                  >
                    {step.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {step.description}
                  </Typography>
                </ProcessStep>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ bgcolor: 'white', py: 10 }} id="features">
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            align="center"
            sx={{ mb: 3, fontWeight: 700, color: 'text.primary' }}
          >
            Built for CS Teams
          </Typography>
          <Typography
            variant="h6"
            align="center"
            sx={{ mb: 8, color: 'text.secondary', maxWidth: 700, mx: 'auto' }}
          >
            Everything you need to eliminate post-call busywork and get back to what matters
          </Typography>

          {/* Task Extraction Interface Screenshot */}
          <Box sx={{ mb: 8 }}>
            <Box
              component="img"
              src="/screenshots/task-edit-interface.png"
              alt="AI-Generated Task Review Interface"
              sx={{
                width: '100%',
                height: 'auto',
                borderRadius: 3,
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                border: '1px solid #e5e7eb'
              }}
            />
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: 'repeat(3, 1fr)'
              },
              gap: 4
            }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <FeatureCard>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {feature.description}
                  </Typography>
                </FeatureCard>
              </motion.div>
            ))}
          </Box>

          {/* Bonus Feature - Coaching */}
          <Box sx={{ mt: 8, textAlign: 'center' }}>
            <Box
              sx={{
                bgcolor: '#f9fafb',
                p: 4,
                borderRadius: 3,
                maxWidth: 700,
                mx: 'auto',
                border: '1px solid #e5e7eb'
              }}
            >
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}>
                📊 Bonus: Call Coaching Insights
              </Typography>
              <Typography color="text.secondary">
                Get AI-powered feedback and coaching recommendations based on your calls to help your team continuously improve their customer interactions.
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Who This Is For Section */}
      <Box sx={{ bgcolor: '#f9fafb', py: 10 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            align="center"
            sx={{ mb: 3, fontWeight: 700, color: 'text.primary' }}
          >
            Built for CS Teams That Are Done With Busywork
          </Typography>
          <Typography
            variant="h6"
            align="center"
            sx={{ mb: 8, color: 'text.secondary', maxWidth: 700, mx: 'auto' }}
          >
            If your team is drowning in post-call admin, we built this for you
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 4
            }}
          >
            <Box
              sx={{
                bgcolor: 'white',
                p: 4,
                borderRadius: 3,
                border: '1px solid #e5e7eb',
                textAlign: 'center'
              }}
            >
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                👔 Heads of Customer Success
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Scale your team's impact without adding headcount—automate the repetitive work holding your CSMs back
              </Typography>
            </Box>

            <Box
              sx={{
                bgcolor: 'white',
                p: 4,
                borderRadius: 3,
                border: '1px solid #e5e7eb',
                textAlign: 'center'
              }}
            >
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                ⚙️ CS Ops Directors
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Eliminate the biggest process bottleneck in your workflow and give your team time back for strategic work
              </Typography>
            </Box>

            <Box
              sx={{
                bgcolor: 'white',
                p: 4,
                borderRadius: 3,
                border: '1px solid #e5e7eb',
                textAlign: 'center'
              }}
            >
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                💼 CS Teams
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Stop spending 20+ hours per week on tickets and get back to what you do best—building customer relationships
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Design Partner CTA Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 10,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ mb: 3, fontWeight: 700 }}>
            Help Us Build the Future of CS Automation
          </Typography>
          <Typography variant="h6" sx={{ mb: 2, opacity: 0.95, lineHeight: 1.6 }}>
            We're looking for forward-thinking CS leaders to partner with us in shaping this tool.
          </Typography>
          <Typography variant="body1" sx={{ mb: 5, opacity: 0.9 }}>
            As a design partner, you'll get early access, direct input on features and roadmap, and preferred pricing when we launch.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center', mb: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ fontSize: '1.5rem' }}>✓</Typography>
              <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
                Early access to the platform
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ fontSize: '1.5rem' }}>✓</Typography>
              <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
                Direct input on features and roadmap
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography sx={{ fontSize: '1.5rem' }}>✓</Typography>
              <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
                Preferred pricing when we launch
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            size="large"
            component="a"
            href="https://calendly.com/throop-dave/30min"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              px: 5,
              py: 2.5,
              borderRadius: '8px',
              textTransform: 'none',
              fontSize: '1.2rem',
              fontWeight: 600,
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
              '&:hover': {
                bgcolor: 'grey.100',
                transform: 'translateY(-2px)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)'
              }
            }}
          >
            Apply to Be a Design Partner
          </Button>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: '#111827', color: '#9ca3af', py: 5, textAlign: 'center' }}>
        <Container maxWidth="lg">
          <Typography variant="body2">
            © 2025 CS Mesh. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;
