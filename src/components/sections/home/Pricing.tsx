'use client';

/**
 * @editableContentMap
 * {
 *   "text-0": "badge",
 *   "text-1": "mainTitle",
 *   "text-2": "mainTitleHighlight",
 *   "text-3": "mainDescription",
 *   "text-4": "billingMonthly",
 *   "text-5": "billingAnnual",
 *   "text-6": "billingAnnualBadge",
 *   "text-7": "plan1Name",
 *   "text-8": "plan1Description",
 *   "text-9": "plan1Price",
 *   "text-10": "plan1CTA",
 *   "link-0": "plan1CTAHref",
 *   "text-11": "plan2Name",
 *   "text-12": "plan2Description",
 *   "text-13": "plan2Price",
 *   "text-14": "plan2Period",
 *   "text-15": "plan2Badge",
 *   "text-16": "plan2CTA",
 *   "link-1": "plan2CTAHref",
 *   "text-17": "plan2Trial",
 *   "text-18": "plan3Name",
 *   "text-19": "plan3Description",
 *   "text-20": "plan3Price",
 *   "text-21": "plan3Badge",
 *   "text-22": "plan3CTA",
 *   "link-2": "plan3CTAHref",
 *   "text-23": "bottomTitle",
 *   "text-24": "bottomDescription",
 *   "text-25": "bottomCTA",
 *   "link-3": "bottomCTAHref"
 * }
 */

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Cpu, Cloud, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface PricingProps {
  badge?: string;
  mainTitle?: string;
  mainTitleHighlight?: string;
  mainDescription?: string;
  billingMonthly?: string;
  billingAnnual?: string;
  billingAnnualBadge?: string;
  plan1Name?: string;
  plan1Description?: string;
  plan1Price?: string;
  plan1CTA?: string;
  plan1CTAHref?: string;
  plan2Name?: string;
  plan2Description?: string;
  plan2Price?: string;
  plan2Period?: string;
  plan2Badge?: string;
  plan2CTA?: string;
  plan2CTAHref?: string;
  plan2Trial?: string;
  plan3Name?: string;
  plan3Description?: string;
  plan3Price?: string;
  plan3Badge?: string;
  plan3CTA?: string;
  plan3CTAHref?: string;
  bottomTitle?: string;
  bottomDescription?: string;
  bottomCTA?: string;
  bottomCTAHref?: string;
}

export default function Pricing({
  badge = 'Flexible Pricing',
  mainTitle = 'Scale Your Innovation',
  mainTitleHighlight = 'Without Breaking the Bank',
  mainDescription = "Choose the perfect tech stack for your team. From startups to enterprise, we've got the tools to accelerate your development cycle.",
  billingMonthly = 'Monthly',
  billingAnnual = 'Annual',
  billingAnnualBadge = 'Save 30%',
  plan1Name = 'Developer',
  plan1Description = 'Perfect for individual developers and small projects',
  plan1Price = 'Free',
  plan1CTA = 'Start Building',
  plan1CTAHref = '/temp',
  plan2Name = 'Team',
  plan2Description = 'Ideal for growing teams and production workloads',
  plan2Price = '$49',
  plan2Period = '/month',
  plan2Badge = 'Most Popular',
  plan2CTA = 'Start Free Trial',
  plan2CTAHref = '/temp',
  plan2Trial = '14-day free trial • No credit card required',
  plan3Name = 'Enterprise',
  plan3Description = 'Custom solutions for large-scale deployments',
  plan3Price = 'Custom',
  plan3Badge = 'White Glove Setup',
  plan3CTA = 'Schedule Demo',
  plan3CTAHref = '/temp',
  bottomTitle = 'Need a custom solution?',
  bottomDescription = 'We work with Fortune 500 companies to build tailored tech infrastructure that scales with your business needs and compliance requirements.',
  bottomCTA = 'Talk to Solutions Team',
  bottomCTAHref = '/temp',
}: PricingProps) {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handlePlan1CTA = () => {
    router.push('/temp');
  };

  const handlePlan2CTA = () => {
    router.push('/temp');
  };

  const handlePlan3CTA = () => {
    router.push('/temp');
  };

  const handleBottomCTA = () => {
    router.push('/temp');
  };
  // ACTION_PLACEHOLDER_END

  const plans = [
    {
      name: plan1Name,
      description: plan1Description,
      price: plan1Price,
      period: '',
      badge: null,
      icon: Cpu,
      features: [
        '5 API endpoints',
        '10GB cloud storage',
        'Basic monitoring',
        'Community support',
        'Standard SSL',
        '99.9% uptime SLA',
      ],
      cta: plan1CTA,
      ctaHandler: handlePlan1CTA,
      popular: false,
    },
    {
      name: plan2Name,
      description: plan2Description,
      price: plan2Price,
      period: plan2Period,
      badge: plan2Badge,
      icon: Cloud,
      features: [
        'Unlimited API calls',
        '500GB cloud storage',
        'Advanced analytics',
        '24/7 priority support',
        'Custom integrations',
        'Auto-scaling infrastructure',
        'Team collaboration tools',
        '99.99% uptime SLA',
      ],
      cta: plan2CTA,
      ctaHandler: handlePlan2CTA,
      popular: true,
    },
    {
      name: plan3Name,
      description: plan3Description,
      price: plan3Price,
      period: '',
      badge: plan3Badge,
      icon: Shield,
      features: [
        'Everything in Team',
        'Unlimited storage',
        'Dedicated infrastructure',
        'SOC 2 compliance',
        'Custom SLA agreements',
        'Dedicated account manager',
        'On-premise deployment',
        'Advanced security features',
      ],
      cta: plan3CTA,
      ctaHandler: handlePlan3CTA,
      popular: false,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20"
          >
            <span data-editable-id="text-0">{badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable-id="text-1">{mainTitle}</span>
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              <span data-editable-id="text-2">{mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            <span data-editable-id="text-3">{mainDescription}</span>
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg border">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm border">
              <span data-editable-id="text-4">{billingMonthly}</span>
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              <span data-editable-id="text-5">{billingAnnual}</span>
              <Badge variant="secondary" className="ml-2 text-xs bg-primary/20 text-primary">
                <span data-editable-id="text-6">{billingAnnualBadge}</span>
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const nameId = `text-${7 + index * 6}`;
            const descId = `text-${8 + index * 6}`;
            const priceId = `text-${9 + index * 6}`;
            const ctaId = `text-${10 + index * 6}`;
            const Icon = plan.icon;

            return (
              <Card
                key={index}
                className={cn(
                  'relative overflow-hidden transition-all duration-300 hover:shadow-lg border',
                  plan.popular
                    ? 'border-primary/50 shadow-lg shadow-primary/10 scale-105 bg-card'
                    : 'border hover:border-primary/20 bg-card'
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      <Star className="size-3 mr-1" />
                      <span data-editable-id="text-15">{plan.badge}</span>
                    </Badge>
                  </div>
                )}

                {/* Background Gradient */}
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
                )}

                <CardHeader className="relative text-center pb-8">
                  <div className="mx-auto mb-4 size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>

                  {plan.badge && !plan.popular && (
                    <Badge
                      variant="outline"
                      className="mb-4 mx-auto w-fit border-primary/20 text-primary"
                    >
                      <span data-editable-id={index === 2 ? 'text-21' : undefined}>
                        {plan.badge}
                      </span>
                    </Badge>
                  )}

                  <CardTitle className="text-2xl mb-2 text-foreground">
                    <span data-editable-id={nameId}>{plan.name}</span>
                  </CardTitle>
                  <CardDescription className="text-base mb-6 text-muted-foreground">
                    <span data-editable-id={descId}>{plan.description}</span>
                  </CardDescription>

                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      <span data-editable-id={priceId}>{plan.price}</span>
                    </span>
                    {plan.period && (
                      <span className="text-muted-foreground mb-1">
                        <span data-editable-id="text-14">{plan.period}</span>
                      </span>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="relative space-y-6">
                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="size-3 text-primary" />
                        </div>
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    className={cn(
                      'w-full text-base py-6',
                      plan.popular
                        ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                        : 'border-primary/20 hover:bg-primary/10'
                    )}
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={plan.ctaHandler}
                    data-editable-id={ctaId}
                  >
                    {plan.popular && <Zap className="size-4 mr-2" />}
                    {plan.cta}
                  </Button>

                  {plan.name === plan2Name && (
                    <p className="text-center text-sm text-muted-foreground">
                      <span data-editable-id="text-17">{plan2Trial}</span>
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4 text-foreground">
            <span data-editable-id="text-23">{bottomTitle}</span>
          </h3>
          <p className="text-muted-foreground mb-6">
            <span data-editable-id="text-24">{bottomDescription}</span>
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={handleBottomCTA}
            className="border-primary/20 hover:bg-primary/10"
            data-editable-id="text-25"
          >
            {bottomCTA}
          </Button>
        </div>
      </div>
    </section>
  );
}
