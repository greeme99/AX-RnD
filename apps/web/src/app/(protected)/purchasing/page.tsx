import { ErpModulePage } from '@/components/erp-module-page';
import { findErpModule } from '@/lib/erp-data';

export default function PurchasingPage() {
  return <ErpModulePage module={findErpModule('/purchasing')!} />;
}
