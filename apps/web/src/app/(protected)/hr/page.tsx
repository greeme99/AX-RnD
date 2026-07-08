import { ErpModulePage } from '@/components/erp-module-page';
import { findErpModule } from '@/lib/erp-data';

export default function HrPage() {
  return <ErpModulePage module={findErpModule('/hr')!} />;
}
