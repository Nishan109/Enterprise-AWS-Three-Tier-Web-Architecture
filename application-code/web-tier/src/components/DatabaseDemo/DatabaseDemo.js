import React, { Component } from 'react';
import './DatabaseDemo.css';

class DatabaseDemo extends Component {
  constructor(props) {
    super(props);
    this.handleTextChange = this.handleTextChange.bind(this);
    this.handleButtonClick = this.handleButtonClick.bind(this);
    this.handleButtonClickDel = this.handleButtonClickDel.bind(this);
    this.state = {
      transactions: [],
      text_amt: "",
      text_desc: "",
      searchQuery: "",
      loading: true,
      toast: null,
      showDeleteConfirm: false
    };
  }

  componentDidMount() {
    this.populateData();
  }

  populateData() {
    this.setState({ loading: true });
    this.fetch_retry('/api/transaction', 3)
      .then(res => res.json())
      .then((data) => {
        this.setState({ transactions: data.result || [], loading: false });
      })
      .catch(() => {
        this.setState({ loading: false });
        this.showToast('Failed to load transactions from RDS', 'error');
      });
  }

  async fetch_retry(url, n) {
    try {
      return await fetch(url);
    } catch (err) {
      if (n === 1) throw err;
      await new Promise(resolve => setTimeout(resolve, 1000));
      return await this.fetch_retry(url, n - 1);
    }
  }

  showToast(message, type = 'success') {
    this.setState({ toast: { message, type } });
    setTimeout(() => {
      this.setState({ toast: null });
    }, 3000);
  }

  handleButtonClickDel() {
    this.setState({ showDeleteConfirm: false });
    const requestOptions = { method: 'DELETE' };
    fetch('/api/transaction', requestOptions)
      .then(response => response.json())
      .then(() => {
        this.populateData();
        this.showToast('All transactions deleted from RDS', 'success');
      })
      .catch(() => {
        this.showToast('Failed to delete transactions', 'error');
      });

    this.setState({ text_amt: "", text_desc: "", transactions: [] });
  }

  handleButtonClick() {
    if (!this.state.text_amt || !this.state.text_desc) {
      this.showToast('Please provide both Amount and Description', 'error');
      return;
    }
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ "amount": this.state.text_amt, "desc": this.state.text_desc })
    };

    fetch('/api/transaction', requestOptions)
      .then(response => response.json())
      .then(() => {
        this.populateData();
        this.showToast('Transaction added to Amazon RDS', 'success');
      })
      .catch(() => {
        this.showToast('Failed to add transaction', 'error');
      });

    this.setState({ text_amt: "", text_desc: "" });
  }

  handleTextChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      this.handleButtonClick();
    }
  };

  renderTableData(filteredTransactions) {
    return filteredTransactions.map((transaction, index) => {
      const { id, amount, description } = transaction;
      return (
        <tr key={id} className="data-row" style={{ "--row-delay": `${index * 0.04}s` }}>
          <td className="td-id">#{id}</td>
          <td className="td-amount">${parseFloat(amount).toFixed(2)}</td>
          <td className="td-desc">{description}</td>
          <td className="td-status">
            <span className="status-badge-persisted">Persisted</span>
          </td>
        </tr>
      );
    });
  }

  render() {
    const { transactions, loading, toast, showDeleteConfirm, searchQuery } = this.state;

    // Computed summary stats
    const totalCount = transactions.length;
    const totalVolume = transactions.reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);
    const avgAmount = totalCount > 0 ? (totalVolume / totalCount) : 0;

    // Filtered transactions
    const filtered = transactions.filter(t => 
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.amount.toString().includes(searchQuery) ||
      t.id.toString().includes(searchQuery)
    );

    return (
      <div className="db-container">
        {/* Toast Notification */}
        {toast && (
          <div className={`toast toast-${toast.type}`}>
            <span className="toast-icon">{toast.type === 'success' ? '✓' : '✕'}</span>
            <span>{toast.message}</span>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="modal-overlay" onClick={() => this.setState({ showDeleteConfirm: false })}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-icon">⚠️</div>
              <h3 className="modal-title">Purge All Database Records?</h3>
              <p className="modal-desc">This action will execute a `DELETE FROM transactions` query on the Amazon RDS MySQL instance. This cannot be undone.</p>
              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={() => this.setState({ showDeleteConfirm: false })}>Cancel</button>
                <button className="btn btn-danger" onClick={this.handleButtonClickDel}>Delete All Records</button>
              </div>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="db-header">
          <div>
            <h1 className="db-title">Transaction <span className="gradient-text">Database Manager</span></h1>
            <p className="db-subtitle">Live query console connected to Amazon RDS MySQL (`webappdb.transactions`)</p>
          </div>
        </div>

        {/* Stats Summary Bar */}
        <div className="db-stats-bar">
          <div className="db-stat-item">
            <div className="db-stat-label">Total Volume</div>
            <div className="db-stat-value text-green">${totalVolume.toFixed(2)}</div>
          </div>
          <div className="db-stat-divider"></div>
          <div className="db-stat-item">
            <div className="db-stat-label">Total Transactions</div>
            <div className="db-stat-value">{totalCount}</div>
          </div>
          <div className="db-stat-divider"></div>
          <div className="db-stat-item">
            <div className="db-stat-label">Average Amount</div>
            <div className="db-stat-value text-blue">${avgAmount.toFixed(2)}</div>
          </div>
          <div className="db-stat-divider"></div>
          <div className="db-stat-item">
            <div className="db-stat-label">Engine</div>
            <div className="db-stat-value text-purple">MySQL 8.4</div>
          </div>
        </div>

        {/* Add Transaction Form */}
        <div className="form-card">
          <div className="form-header-bar">
            <h2 className="form-title">➕ Execute Insert Query</h2>
            <span className="query-code-tag">INSERT INTO `transactions`</span>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="text_amt">Amount ($)</label>
              <input
                id="text_amt"
                className="form-input"
                type="number"
                step="0.01"
                name="text_amt"
                value={this.state.text_amt}
                onChange={this.handleTextChange}
                onKeyPress={this.handleKeyPress}
                placeholder="e.g. 400.00"
              />
            </div>
            <div className="form-group flex-2">
              <label className="form-label" htmlFor="text_desc">Description</label>
              <input
                id="text_desc"
                className="form-input"
                type="text"
                name="text_desc"
                value={this.state.text_desc}
                onChange={this.handleTextChange}
                onKeyPress={this.handleKeyPress}
                placeholder="e.g. Server Maintenance, AWS Bill, etc."
              />
            </div>
            <div className="form-group form-group-btn">
              <button className="btn btn-primary" onClick={this.handleButtonClick}>
                <span>Add Record</span>
              </button>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="table-card">
          <div className="table-header">
            <div className="table-header-left">
              <h2 className="table-title">Database Records</h2>
              <span className="record-badge">{filtered.length} of {totalCount} records</span>
            </div>
            <div className="table-header-right">
              <input 
                type="text"
                className="table-search-input"
                placeholder="🔍 Filter records..."
                value={searchQuery}
                onChange={(e) => this.setState({ searchQuery: e.target.value })}
              />
              <button
                className="btn btn-danger-outline"
                onClick={() => this.setState({ showDeleteConfirm: true })}
                disabled={transactions.length === 0}
              >
                🗑 Purge Database
              </button>
            </div>
          </div>

          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Fetching records from Amazon RDS...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🗄️</div>
              <h3>{searchQuery ? 'No Matching Records' : 'Database Empty'}</h3>
              <p>{searchQuery ? 'Try adjusting your search filter.' : 'Insert a new transaction above to store data in Amazon RDS.'}</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Record ID</th>
                    <th>Amount</th>
                    <th>Description</th>
                    <th>Storage Status</th>
                  </tr>
                </thead>
                <tbody>
                  {this.renderTableData(filtered)}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default DatabaseDemo;