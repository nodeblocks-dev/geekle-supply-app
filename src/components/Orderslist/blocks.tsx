import {
  DateCell,
  MenuItemProps,
  PaginationProps,
  Table as TableBase,
  TextCell,
} from '@basaldev/blocks-frontend-framework';
import {ListOrderTableRowData} from '@nodeblocks/frontend-list-order-block/dist/TableLayout/TableLayout';

type TableProps = {
  onOrderAccepted: (id: string, title: string) => void;
  onOrderRejected: (id: string, title: string) => void;
  onOrderUnderReview: (id: string, title: string) => void;
  onOrderUnread: (id: string, title: string) => void;
  onChatOpen: (id: string, title: string) => void;
  isLoading: boolean;
  rowData: ListOrderTableRowData[];
  rowHref: (row: ListOrderTableRowData) => string;
  onNavigate: (to: string) => void;
  pagination: PaginationProps;
  currentTab: string;
  labels: {
    emptyStateMessage: string;
    headerRow: {
      createdAt: string;
      title: string;
      productName: string;
    };
    rowActions: {
      rejection: string;
      underReview: string;
      accepted: string;
      unread: string;
    };
  };
};

type Column = {
  // TODO: fix types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cell: (cell: any) => React.ReactNode;
  header: string;
  meta: {shouldStretch: boolean};
};

export const Table: React.FC<TableProps> = ({
  onOrderAccepted,
  onOrderRejected,
  onOrderUnderReview,
  onOrderUnread,
  onChatOpen,
  isLoading,
  rowData,
  rowHref,
  onNavigate,
  pagination,
  labels,
  currentTab,
}) => {
  const createDropdownMenu = (cell: ListOrderTableRowData): Array<Omit<MenuItemProps, 'onNavigate'>> => {
    if (currentTab === 'underReview' || currentTab === 'unread') {
      return [
        {
          icon: 'check_circle_outline',
          onClick: () => {
            onOrderAccepted(cell.id, cell.title);
          },
          text: labels.rowActions.accepted,
        },
        {
          icon: 'cancel',
          onClick: () => {
            onOrderRejected(cell.id, cell.title);
          },
          text: labels.rowActions.rejection,
        },
        {
          icon: currentTab === 'unread' ? 'bookmark_add' : 'bookmark_remove',
          onClick: () =>
            currentTab === 'unread' ? onOrderUnderReview(cell.id, cell.title) : onOrderUnread(cell.id, cell.title),
          text: currentTab === 'underReview' ? labels.rowActions.underReview : labels.rowActions.unread,
        },
      ];
    }
    if (currentTab === 'accepted') {
      return [
        {
          icon: 'mail',
          onClick: () => onChatOpen(cell.id, cell.title),
          text: 'メッセージを送る',
        },
      ];
    }
    return [];
  };

  const columns: Column[] = [
    {
      cell: cell => {
        return <TextCell label={cell.row.original.title} />;
      },
      header: labels.headerRow.title,
      meta: {shouldStretch: true},
    },
    {
      cell: cell => <TextCell label={cell.row.original.productName} />,
      header: labels.headerRow.productName,
      meta: {shouldStretch: true},
    },
    {
      cell: cell => <DateCell date={cell.row.original.createdAt} showTime={true} />,
      header: labels.headerRow.createdAt,
      meta: {shouldStretch: true},
    },
  ];

  return (
    <TableBase
      columns={columns}
      dropdownMenuItems={cell => createDropdownMenu(cell)}
      initialState={{}}
      emptyState={{
        icon: 'person',
        message: labels.emptyStateMessage,
      }}
      isLoading={isLoading}
      data={rowData}
      rowHref={rowHref}
      onNavigate={onNavigate}
      pagination={pagination}
    />
  );
};
