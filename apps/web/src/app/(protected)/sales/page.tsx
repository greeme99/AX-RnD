import { ErpModulePage } from '@/components/erp-module-page';
import { findErpModule } from '@/lib/erp-data';

export default function SalesPage() {
  return <ErpModulePage module={findErpModule('/sales')!} />;
}
