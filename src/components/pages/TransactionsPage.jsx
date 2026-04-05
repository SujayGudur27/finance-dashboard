import { useState } from 'react';
import TransactionFilters from '../transactions/TransactionFilters';
import TransactionTable from '../transactions/TransactionTable';
import AddEditTransactionModal from '../transactions/AddEditTransactionModal';
import useStore from '../../store/useStore';

export default function TransactionsPage() {
  const { deleteTransaction } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const handleAdd = () => {
    setSelectedTransaction(null);
    setModalOpen(true);
  };

  const handleEdit = (tx) => {
    setSelectedTransaction(tx);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    deleteTransaction(id);
  };

  return (
    <div>
      <TransactionFilters onAddClick={handleAdd} />
      <TransactionTable onEdit={handleEdit} onDelete={handleDelete} />
      <AddEditTransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        transaction={selectedTransaction}
      />
    </div>
  );
}