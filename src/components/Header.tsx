import React from 'react';
import { AppBar, Toolbar, Container, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';

const StyledAppBar = styled(AppBar)(() => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 2px 20px rgba(0, 0, 0, 0.1)',
}));

const StyledLink = styled('a')(({ theme }) => ({
  textDecoration: 'none',
  color: theme.palette.text.primary,
  fontWeight: 500,
  transition: 'color 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    color: theme.palette.primary.main,
  },
}));

const Logo = styled(RouterLink)(({ theme }) => ({
  fontSize: '1.8rem',
  fontWeight: 700,
  color: theme.palette.primary.main,
  textDecoration: 'none',
}));

const CTAButton = styled('a')(({ theme }) => ({
  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  color: 'white',
  padding: '0.75rem 1.5rem',
  borderRadius: '50px',
  textTransform: 'none',
  fontWeight: 600,
  textDecoration: 'none',
  display: 'inline-block',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 10px 25px ${theme.palette.primary.main}4D`,
  },
}));

const Header = () => {
  const scrollToSection = (sectionId: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <StyledAppBar position="fixed" color="inherit">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Logo to="/">CS Mesh</Logo>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
            <StyledLink onClick={scrollToSection('features')}>
              Features
            </StyledLink>
            <StyledLink onClick={scrollToSection('how-it-works')}>
              How It Works
            </StyledLink>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CTAButton href="https://calendly.com/throop-dave/30min" target="_blank" rel="noopener noreferrer">
              Get Started
            </CTAButton>
          </Box>
        </Toolbar>
      </Container>
    </StyledAppBar>
  );
};

export default Header;
