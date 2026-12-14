import {useState} from 'react';
import {api} from '../api/client';
import Pager from '../components/Pager';
import {usePaged} from '../components/usePaged';

const when = d => new Date(d).toLocaleString();

export default function AdminPage() {
  const [tab, setTab] = useState('users');
  return (
    <>
      <h1>🛠️ Admin</h1>
      <div className="row">
        <button className={tab === 'users' ? 'on' : ''} onClick={() => setTab('users')}>Users</button>
        <button className={tab === 'logins' ? 'on' : ''} onClick={() => setTab('logins')}>Sign-in log</button>
      </div>
      {tab === 'users' ? <Users /> : <Logins />}
    </>
  );
}

function Users() {
  const [search, setSearch] = useState('');
  const {result, error, setPage} = usePaged(api.adminUsers, {search}, 20);
  return (
    <>
      <input className="search" placeholder="Search name or email" value={search} onChange={e => setSearch(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Logins</th><th>Last login</th><th>Joined</th></tr></thead>
        <tbody>
          {result?.items.map(u => (
            <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.loginCount}</td><td>{when(u.lastLoginAt)}</td><td>{when(u.createdAt)}</td></tr>
          ))}
        </tbody>
      </table>
      {result && <p className="muted">{result.totalCount} users</p>}
      <Pager result={result} onPage={setPage} />
    </>
  );
}

function Logins() {
  const {result, error, setPage} = usePaged(api.adminLogins, {}, 20);
  return (
    <>
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead><tr><th>When</th><th>Email</th><th>Provider</th><th>Result</th><th>IP</th></tr></thead>
        <tbody>
          {result?.items.map(l => (
            <tr key={l.id}>
              <td>{when(l.loggedInAt)}</td><td>{l.email || '—'}</td><td>{l.provider}</td>
              <td>{l.success ? '✅' : `❌ ${l.failureReason ?? ''}`}</td><td>{l.ipAddress}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pager result={result} onPage={setPage} />
    </>
  );
}
