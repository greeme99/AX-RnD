import { ErpModulePage } from '@/components/erp-module-page';
import { findErpModule } from '@/lib/erp-data';

export default function FinancePage() {
  return <ErpModulePage module={findErpModule('/finance')!} />;
}
