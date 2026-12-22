import { QuickApplicationForm } from '@/components/forms/QuickApplicationForm';

export function AgentApplicationForm({
  defaultApp,
  isHindi = false,
  id = 'apply',
  title,
  subtitle,
}: {
  defaultApp?: string;
  isHindi?: boolean;
  id?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <QuickApplicationForm
      id={id}
      mode="agent"
      defaultApp={defaultApp}
      isHindi={isHindi}
      title={title}
      subtitle={subtitle}
    />
  );
}
