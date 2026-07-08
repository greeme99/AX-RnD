import { ErpModulePage } from '@/components/erp-module-page';
import { findErpModule } from '@/lib/erp-data';

export default function InventoryPage() {
  return <ErpModulePage module={findErpModule('/inventory')!} />;
}
