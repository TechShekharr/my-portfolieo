import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import type { SocialPlatform } from '../data/social';

interface SocialIconProps {
  id: SocialPlatform;
  size?: number;
}

export function SocialIcon({ id, size = 16 }: SocialIconProps) {
  switch (id) {
    case 'github':
      return <Github size={size} strokeWidth={1.6} />;
    case 'linkedin':
      return <Linkedin size={size} strokeWidth={1.6} />;
    case 'instagram':
      return <Instagram size={size} strokeWidth={1.6} />;
    case 'email':
      return <Mail size={size} strokeWidth={1.6} />;
  }
}
