"use client"
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardMedia, Typography, Box, Chip } from '@mui/material'

export type PostCardProps = {
    slug: string
    title: string
    date: string
    tags: string[]
    summary: string
    cover?: string
    readingTimeMinutes?: number
}

export default function PostCard(props: PostCardProps) {
    const { slug, title, date, tags, cover, summary } = props
    const primaryTag = tags?.[0]
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })

    return (
        <Link href={`/blog/${slug}`} prefetch style={{ textDecoration: 'none' }}>
            <Card 
                className="premium-card"
                sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: 'var(--surface)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 'var(--card-shadow-hover)',
                    }
                }}
            >
                <CardMedia
                    sx={{
                        position: 'relative',
                        paddingTop: '56.25%', // 16:9 aspect ratio
                        backgroundColor: 'var(--surface)',
                        overflow: 'hidden',
                    }}
                >
                    {cover ? (
                        <Image
                            src={cover}
                            alt={title}
                            fill
                            style={{
                                objectFit: 'cover',
                            }}
                            sizes="(min-width:1600px) 18vw, (min-width:1280px) 21vw, (min-width:1024px) 26vw, (min-width:640px) 42vw, 90vw"
                        />
                    ) : (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'linear-gradient(135deg, #7F1DFF 0%, #FF0080 100%)',
                                opacity: 0.8,
                            }}
                        />
                    )}
                </CardMedia>
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                        {primaryTag && (
                            <Chip 
                                label={primaryTag}
                                size="small"
                                sx={{
                                    backgroundColor: 'rgba(34, 211, 238, 0.1)',
                                    color: 'var(--accent-cyan)',
                                    fontWeight: 600,
                                    fontSize: '0.75rem',
                                    height: '24px',
                                    border: '1px solid rgba(34, 211, 238, 0.2)',
                                }}
                            />
                        )}
                        <Typography 
                            variant="caption" 
                            sx={{ 
                                color: 'var(--text-secondary)',
                                fontWeight: 500,
                            }}
                        >
                            {formattedDate}
                        </Typography>
                    </Box>
                    <Typography 
                        variant="h6" 
                        component="h3"
                        sx={{ 
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-space-grotesk)',
                            fontWeight: 600,
                            lineHeight: 1.3,
                            mb: 1,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                        }}
                    >
                        {title}
                    </Typography>
                    <Typography 
                        variant="body2" 
                        sx={{ 
                            color: 'var(--text-secondary)',
                            lineHeight: 1.6,
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                        }}
                    >
                        {summary}
                    </Typography>
                </CardContent>
            </Card>
        </Link>
    )
}
