import { QuickApplicationForm } from '@/components/forms/QuickApplicationForm';

export function HostApplicationForm({
  defaultApp,
  isHindi = false,
  id = 'apply',
}: {
  defaultApp?: string;
  isHindi?: boolean;
  id?: string;
}) {
  return (
    <QuickApplicationForm
      id={id}
      mode="host"
      defaultApp={defaultApp}
      isHindi={isHindi}
    />
  );
}
