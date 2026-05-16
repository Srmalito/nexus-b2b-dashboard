export function ServerTable() {
  return (
    <div className="card table-card">
      <h3>Active Servers</h3>
      <div className="table-responsive">
        <table className="nexus-table">
          <thead>
            <tr>
              <th>Region</th>
              <th>Status</th>
              <th>CPU Load</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>US-East-1</td>
              <td><span className="status-badge success">Online</span></td>
              <td>45%</td>
            </tr>
            <tr>
              <td>EU-Central-1</td>
              <td><span className="status-badge success">Online</span></td>
              <td>62%</td>
            </tr>
            <tr>
              <td>AP-South-1</td>
              <td><span className="status-badge warning">High Load</span></td>
              <td>89%</td>
            </tr>
            <tr>
              <td>SA-East-1</td>
              <td><span className="status-badge success">Online</span></td>
              <td>31%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
