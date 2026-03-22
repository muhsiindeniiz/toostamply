import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GradientGuideAnimatedPage() {
  return (
    <>
      <Helmet>
        <title>CSS Animated Gradient Background — Complete Guide with Generator | TooStamply</title>
        <meta name="description" content="Learn how to create smooth animated gradient backgrounds using CSS keyframes. Includes a free animated gradient generator and code examples." />
        <link rel="canonical" href="https://www.toostamply.com/gradient/guide-animated" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'CSS Animated Gradient Background — Complete Guide with Generator',
          description: 'Learn how to create smooth animated gradient backgrounds using CSS keyframes. Includes a free animated gradient generator and code examples.',
          author: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          publisher: { '@type': 'Organization', name: 'TooStamply', url: 'https://www.toostamply.com' },
          mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.toostamply.com/gradient/guide-animated' },
        })}</script>
      </Helmet>

      <article className="max-w-3xl mx-auto px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          CSS Animated Gradient Backgrounds — Complete Guide
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Animated gradient backgrounds add life and energy to any web page. When done well, they create a subtle sense
          of motion that makes static content feel dynamic without being distracting. This guide covers everything you
          need to know about creating smooth, performant animated gradients using CSS keyframes, including common patterns,
          performance pitfalls, and accessibility considerations.
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">CSS Animation Basics for Gradients</h2>
          <p className="mb-3">
            The fundamental principle is that CSS cannot animate the <code className="bg-muted px-1.5 py-0.5 rounded text-sm">background</code>
            property directly between two different gradients — the browser treats gradient functions as images, not
            animatable values. Instead, we animate other properties that change how the gradient appears: background-position,
            background-size, or custom properties (CSS variables).
          </p>
          <p className="mb-3">
            The most common and reliable technique is the background-position shift. You create a gradient that is larger
            than its container (typically 200% to 400% of the element's dimensions) and then animate the background-position
            to slide the gradient across the element:
          </p>
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono mb-3 overflow-x-auto">
{`.animated-gradient {
  background: linear-gradient(135deg, #6366f1, #ec4899, #f59e0b, #6366f1);
  background-size: 200% 200%;
  animation: gradientShift 6s ease infinite alternate;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`}</pre>
          <p>
            The key trick is repeating the first color at the end of the gradient to create a seamless loop when the
            position cycles back to the start.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Background-Position Shift vs Keyframe Color Changes</h2>
          <p className="mb-3">
            The background-position approach is the most reliable because it uses GPU-accelerated compositing. The browser
            renders the gradient texture once and then simply moves it around, which is very fast. This is the preferred
            method for production use.
          </p>
          <p className="mb-3">
            An alternative is to use CSS custom properties (also known as CSS variables) to animate individual color
            values within the gradient. This is supported in modern browsers using the <code className="bg-muted px-1.5 py-0.5 rounded text-sm">@property</code> rule:
          </p>
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono mb-3 overflow-x-auto">
{`@property --color-a {
  syntax: '<color>';
  inherits: false;
  initial-value: #6366f1;
}
@property --color-b {
  syntax: '<color>';
  inherits: false;
  initial-value: #ec4899;
}

.gradient {
  background: linear-gradient(135deg, var(--color-a), var(--color-b));
  animation: colorCycle 8s ease infinite alternate;
}

@keyframes colorCycle {
  0% { --color-a: #6366f1; --color-b: #ec4899; }
  50% { --color-a: #f59e0b; --color-b: #10b981; }
  100% { --color-a: #6366f1; --color-b: #ec4899; }
}`}</pre>
          <p>
            This approach is more flexible because it actually changes the gradient colors, not just the position. However,
            it requires the browser to recompute the gradient on every frame, which is more expensive. Use it only when
            the position-shift technique cannot achieve the visual effect you need.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Making Gradient Animations Smooth and Performant</h2>
          <p className="mb-3">
            The number one rule for smooth gradient animations is to avoid forcing the browser to repaint the gradient on
            every frame. The background-position technique achieves this because the browser can use GPU compositing to
            move the pre-rendered gradient texture. Here are additional tips:
          </p>
          <p className="mb-3">
            Use <code className="bg-muted px-1.5 py-0.5 rounded text-sm">will-change: background-position</code> to hint
            to the browser that this property will be animated. This allows the browser to optimize by promoting the
            element to its own compositing layer. Remove the hint when the animation stops to free GPU memory.
          </p>
          <p className="mb-3">
            Keep the gradient simple. Each additional color stop increases the complexity of the texture the browser must
            generate. For animated gradients, 2-4 stops is optimal. If you need a complex gradient, consider using a
            static PNG background with a simple animated overlay gradient.
          </p>
          <p>
            Set <code className="bg-muted px-1.5 py-0.5 rounded text-sm">background-size</code> to a round multiple of
            the element size (200%, 300%, 400%). Non-round values can cause subpixel rendering artifacts that appear as
            flickering or banding during animation.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Accessibility: prefers-reduced-motion</h2>
          <p className="mb-3">
            Not all users want animated backgrounds. Some users experience motion sickness, seizures, or simply find
            animation distracting. The <code className="bg-muted px-1.5 py-0.5 rounded text-sm">prefers-reduced-motion</code>
            media query allows you to respect the user's system preferences:
          </p>
          <pre className="bg-muted rounded-lg p-4 text-sm font-mono mb-3 overflow-x-auto">
{`@media (prefers-reduced-motion: reduce) {
  .animated-gradient {
    animation: none;
    background-size: 100% 100%;
  }
}`}</pre>
          <p className="mb-3">
            Always include this media query when deploying animated gradients. It is not just a best practice — it is
            a WCAG 2.1 Level AA requirement. Approximately 30% of mobile users and 10% of desktop users have reduced
            motion enabled.
          </p>
          <p>
            Our gradient generator includes this media query in every animated gradient export automatically.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Common Animation Patterns and Code Examples</h2>
          <p className="mb-3">
            The most popular animated gradient pattern is the slow color shift hero background. This pattern uses 3-4
            colors with a 6-10 second animation duration and the alternate direction to create a gentle breathing effect.
            It works well for landing page hero sections, login pages, and dashboard backgrounds.
          </p>
          <p className="mb-3">
            Another common pattern is the loading state gradient: a faster animation (2-3 seconds) with a linear timing
            function, used as a skeleton loading indicator. The colors are typically two shades of gray to mimic the
            shimmer effect that users associate with content loading.
          </p>
          <p className="mb-6">
            For buttons and interactive elements, consider a hover-triggered gradient shift. Instead of a continuous
            animation, the gradient only moves when the user hovers, creating a responsive, interactive feel without
            the performance cost of constant animation.
          </p>
          <Link to="/gradient">
            <Button size="lg">
              Create an animated gradient
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </section>
      </article>
    </>
  );
}
