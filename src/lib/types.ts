export type BlockType = 'link' | 'image_card' | 'contact' | 'divider' | 'text';
export type Theme = 'midnight' | 'paper' | 'sol';

export interface Block {
  id: string;
  site_id: string;
  type: BlockType;
  sort_order: number;
  is_visible: boolean;
  data: Record<string, string>;
}

export interface Site {
  id: string;
  owner_id: string;
  slug: string;
  title: string;
  bio: string;
  avatar_url: string | null;
  theme: Theme;
  published: boolean;
  show_watermark: boolean;
  custom_domain: string | null;
  custom_domain_status: 'pending' | 'active';
  created_at: string;
  updated_at: string;
}
