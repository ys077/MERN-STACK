import { useState } from 'react';

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function getInitialFormState(editingTransaction, categoriesByType) {
  if (editingTransaction) {
    return {
      title: editingTransaction.title,
      amount: String(editingTransaction.amount),
      type: editingTransaction.type,
      category: editingTransaction.category,
      date: editingTransaction.date,
    };
  }

  return {
    title: '',
    amount: '',
    type: 'expense',
    category: categoriesByType.expense[0],
    date: getTodayDate(),
  };
}

export default function TransactionForm({
  categoriesByType,
  editingTransaction,
  onSave,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(() =>
    getInitialFormState(editingTransaction, categoriesByType)
  );
  const [errors, setErrors] = useState({});

  const availableCategories = categoriesByType[formData.type] || [];

  const handleTypeChange = (nextType) => {
    const nextCategories = categoriesByType[nextType] || [];
    setFormData((prev) => ({
      ...prev,
      type: nextType,
      category: nextCategories.includes(prev.category)
        ? prev.category
        : nextCategories[0] || '',
    }));
    setErrors((prev) => ({ ...prev, category: undefined }));
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedTitle = formData.title.trim();
    const numericAmount = Number(formData.amount);

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a transaction title.';
    }

    if (formData.amount === '' || Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = 'Amount must be a number greater than 0.';
    }

    if (!formData.category.trim()) {
      nextErrors.category = 'Please select a category.';
    }

    if (!formData.date) {
      nextErrors.date = 'Please select a valid date.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      id: editingTransaction ? editingTransaction.id : undefined,
      title: formData.title.trim(),
      amount: Math.round(Number(formData.amount) * 100) / 100,
      type: formData.type,
      category: formData.category,
      date: formData.date,
    });

    if (!editingTransaction) {
      setFormData(getInitialFormState(null, categoriesByType));
    }
    setErrors({});
  };

  return (
    <section className="card form-card" aria-labelledby="transaction-form-heading">
      <h2 id="transaction-form-heading" className="section-title">
        {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
      </h2>

      <form className="transaction-form" onSubmit={handleSubmit} noValidate>
        <div className="type-toggle" role="group" aria-label="Transaction type">
          <button
            type="button"
            className={`type-btn${formData.type === 'expense' ? ' is-active is-expense' : ''}`}
            onClick={() => handleTypeChange('expense')}
            aria-pressed={formData.type === 'expense'}
          >
            Expense
          </button>
          <button
            type="button"
            className={`type-btn${formData.type === 'income' ? ' is-active is-income' : ''}`}
            onClick={() => handleTypeChange('income')}
            aria-pressed={formData.type === 'income'}
          >
            Income
          </button>
        </div>

        <div className="form-field">
          <label htmlFor="tx-title">Title</label>
          <input
            id="tx-title"
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Grocery shopping, Monthly salary"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'tx-title-error' : undefined}
          />
          {errors.title && (
            <p id="tx-title-error" className="field-error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="tx-amount">Amount ($)</label>
            <input
              id="tx-amount"
              type="number"
              min="0.01"
              step="0.01"
              value={formData.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              placeholder="0.00"
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'tx-amount-error' : undefined}
            />
            {errors.amount && (
              <p id="tx-amount-error" className="field-error" role="alert">
                {errors.amount}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="tx-date">Date</label>
            <input
              id="tx-date"
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'tx-date-error' : undefined}
            />
            {errors.date && (
              <p id="tx-date-error" className="field-error" role="alert">
                {errors.date}
              </p>
            )}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="tx-category">Category</label>
          <select
            id="tx-category"
            value={formData.category}
            onChange={(e) => handleChange('category', e.target.value)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'tx-category-error' : undefined}
          >
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="tx-category-error" className="field-error" role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingTransaction ? 'Update Transaction' : 'Add Transaction'}
          </button>
          {editingTransaction && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
