import './MockDashboard.css';

function MockDashboard() {
    return (
        <div className="mock-dashboard">
            <div className="dashboard-window">
                <div className="dashboard-header">
                    <div className="window-controls">
                        <span className="control close"></span>
                        <span className="control minimize"></span>
                        <span className="control maximize"></span>
                    </div>
                </div>
                <div className="dashboard-body">
                    <div className="sidebar-mock">
                        <div className="mock-item active"></div>
                        <div className="mock-item"></div>
                        <div className="mock-item"></div>
                        <div className="mock-item"></div>
                    </div>
                    <div className="content-mock">
                        <div className="stats-row">
                            <div className="stat-card-mock"></div>
                            <div className="stat-card-mock"></div>
                            <div className="stat-card-mock"></div>
                        </div>
                        <div className="main-chart-mock"></div>
                        <div className="table-mock">
                            <div className="table-row-mock"></div>
                            <div className="table-row-mock"></div>
                            <div className="table-row-mock"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="blob-mock"></div>
            <div className="blob-mock-2"></div>
        </div>
    );
}

export default MockDashboard;
