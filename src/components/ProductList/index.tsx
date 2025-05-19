import './styles.css';

import * as ListProducts from '@nodeblocks/frontend-list-products-block';

import {customMessages} from '../../constants';
import {routes} from '../../routes';
import {translations} from '../../translations';
import {CustomProduct, PublicationStatusTabs} from '../../types/product';
import {AsideBar} from '../../ui-kit/AsideBar';

export interface ApplicationsListProps {
  isLoading: boolean;
  products: CustomProduct[];
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  pagination: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
  tab: PublicationStatusTabs;
  onTabChange: (tab: PublicationStatusTabs) => void;
  onRowClick: (id: string) => void;
  onProductUnarchive: (id: string) => Promise<void>;
  onProductPrivate: (id: string) => Promise<void>;
  onProductPublic: (id: string) => Promise<void>;
  onProductArchive: (id: string) => Promise<void>;
}

export function ProductsList({
  products,
  isMenuOpen,
  onMenuOpen,
  pagination,
  tab,
  onTabChange,
  onRowClick,
  onProductUnarchive,
  onProductPrivate,
  onProductPublic,
  onProductArchive,
}: ApplicationsListProps) {
  const data = products?.map(product => ({
    category: translations.categories[product?.category?.name as keyof typeof translations.categories],
    createdAt: product?.createdAt,
    id: product?.id,
    numberOfApplicants: String(product?.customFields?.order_count || 0),
    title: product?.name,
    updatedAt: product?.updatedAt,
    publication: {
      since: product?.publication?.since,
      until: product?.publication?.until,
      status: product?.publication?.status,
    },
  }));
  return (
    <div className="products-list-wrapper">
      <AsideBar isMenuOpen={isMenuOpen} onMenuOpen={onMenuOpen} currentPath={routes.products} />
      <ListProducts.Root>
        <ListProducts.TableLayout
          onProductUnarchive={onProductUnarchive}
          onProductPrivate={onProductPrivate}
          onProductPublic={onProductPublic}
          onProductArchive={onProductArchive}
          createHref={routes.productCreate}
          title="求人"
          updateRowHref={row => `${row.id}/update`}
          rowHref={row => row.id}
          onTabChange={onTabChange}
          currentTab={tab}
          pagination={pagination}
          onNavigate={onRowClick}
          labels={{
            emptyStateMessage: customMessages.NO_PRODUCTS,
            headerRow: {
              createdAt: '作成',
              numberOfApplicants: '応募人数',
              publicationPeriod: '公開期間',
              title: 'タイトル',
              updatedAt: '最終更新',
            },
            rowActions: {
              archive: 'アーカイブ',
              edit: '編集',
              private: '非公開',
              public: '公開',
              unarchive: 'アーカイブから復元',
            },
            tabs: {
              archive: 'アーカイブ',
              beforePublication: '公開前',
              notPublished: '非公開',
              publicationEnded: '公開終了',
              published: '公開中',
            },
            unsetDateMessage: '',
            actions: {
              createProduct: '新規求人を作成',
            },
          }}
          rowData={data}
        >
          {({defaultBlocks}) => {
            return {
              blocks: {...defaultBlocks},
            };
          }}
        </ListProducts.TableLayout>
      </ListProducts.Root>
    </div>
  );
}
