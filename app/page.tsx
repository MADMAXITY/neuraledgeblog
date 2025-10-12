import { readAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'
import BookCallButton from '@/components/BookCallButton'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { Container, Typography, Box, Grid } from '@mui/material'

export const metadata: Metadata = {
  title: 'NeuralEdge Lab — Blog',
  description: 'AI-automation & research studio — insights, engineering, and ops.',
  alternates: { canonical: absoluteUrl('/') },
}

export default async function HomePage() {
  const posts = (await readAllPosts()).slice(0, 9)
  return (
    <div>
      <Box 
        component="section" 
        sx={{ 
          position: 'relative', 
          overflow: 'hidden', 
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          background: 'linear-gradient(180deg, rgba(127, 29, 255, 0.05) 0%, transparent 100%)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            left: '-8rem',
            top: '-8rem',
            height: '18rem',
            width: '18rem',
            borderRadius: '50%',
            backgroundImage: 'linear-gradient(135deg, #7F1DFF, #FF0080)',
            opacity: 0.15,
            filter: 'blur(60px)',
          }}
        />
        <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 } }}>
          <Typography 
            variant="h1" 
            sx={{ 
              fontFamily: 'var(--font-space-grotesk)',
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              mb: 3,
            }}
          >
            <Box component="span" className="gradient-text">AI automation</Box> that ships. Research that matters.
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              maxWidth: '42rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              fontSize: { xs: '1.125rem', md: '1.25rem' },
              mb: 4,
            }}
          >
            NeuralEdge Lab is an AI-automation & research studio. Engineering notes, patterns, and production learnings.
          </Typography>
          <Box>
            <BookCallButton />
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ mb: 6 }}>
          <Typography 
            variant="h2" 
            sx={{ 
              fontFamily: 'var(--font-space-grotesk)',
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              color: 'var(--text-primary)',
              mb: 1,
            }}
          >
            Latest Posts
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: 'var(--text-secondary)',
              fontSize: '1.125rem',
            }}
          >
            Explore our latest insights and learnings
          </Typography>
        </Box>
        <Grid container spacing={4}>
          {posts.map((p) => (
            <Grid item xs={12} sm={6} lg={4} key={p.slug}>
              <PostCard {...p} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Footer />
    </div>
  )
} 
