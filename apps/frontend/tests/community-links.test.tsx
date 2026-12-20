import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CommunityLinks, type CommunityLinksVariant } from '@/components/common/community-links';
import { COMMUNITY_LINKS } from '@/lib/constants/community-links';

// Real English labels, so a missing locale key (which renders as the key) fails here too.
vi.mock('@/lib/context/language-context', () => ({
  useLanguage: () => ({ uiLanguage: 'en' }),
}));

const VARIANTS: CommunityLinksVariant[] = ['hero', 'strip', 'builder', 'settings', 'about'];

const names = (variant: CommunityLinksVariant) => {
  const { unmount } = render(<CommunityLinks variant={variant} />);
  const found = screen.getAllByRole('link').map((link) => link.textContent);
  unmount();
  return found;
};

describe('community links', () => {
  it('points the three links at the owner profile, repo, and contributors', () => {
    expect(COMMUNITY_LINKS).toEqual({
      follow: 'https://github.com/StrangerLooter',
      star: 'https://github.com/StrangerLooter/Resume-Matcher',
      contributors: 'https://github.com/StrangerLooter/Resume-Matcher/graphs/contributors',
    });

    render(<CommunityLinks variant="strip" />);
    const hrefOf = (name: string) => screen.getByRole('link', { name }).getAttribute('href');
    expect(hrefOf('Follow @StrangerLooter')).toBe('https://github.com/StrangerLooter');
    expect(hrefOf('Star')).toBe('https://github.com/StrangerLooter/Resume-Matcher');
    expect(hrefOf('Contributors')).toBe(
      'https://github.com/StrangerLooter/Resume-Matcher/graphs/contributors'
    );
  });

  it.each(VARIANTS)('opens every %s link in a new tab, with no referrer leak', (variant) => {
    render(<CommunityLinks variant={variant} />);
    for (const link of screen.getAllByRole('link')) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('is links only: no external images', () => {
    const { container } = render(<CommunityLinks variant="about" />);
    expect(container.querySelector('img')).toBeNull();
    expect(within(container).getAllByRole('link')).toHaveLength(3);
  });

  it('shows each placement its own set of links', () => {
    expect(names('hero')).toEqual(['Follow @StrangerLooter', 'Star']);
    expect(names('strip')).toEqual(['Follow @StrangerLooter', 'Star', 'Contributors']);
    expect(names('builder')).toEqual(['Star on GitHub']);
    expect(names('settings')).toEqual(['Star on GitHub', 'Contributors']);
    expect(names('about')).toEqual(['Follow @StrangerLooter', 'Star on GitHub', 'Contributors']);
  });
});
