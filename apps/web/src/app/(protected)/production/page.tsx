import { ErpModulePage } from '@/components/erp-module-page';
import { findErpModule } from '@/lib/erp-data';

export default function ProductionPage() {
  return <ErpModulePage module={findErpModule('/production')!} />;
}
