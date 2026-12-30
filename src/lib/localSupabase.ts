import { createSeedDatabase, DEMO_ACCOUNTS } from './seedData';

type Row = Record<string, any>;
type Filter = { column: string; op: string; value: any };
type Order = { column: string; ascending: boolean };

const DB_KEY = 'gestion-chantier-db-v2';
const SESSION_KEY = 'gestion-chantier-session';
const ACCOUNTS_KEY = 'gestion-chantier-accounts';
const FILES_KEY = 'gestion-chantier-files';

type Relation = { table: string; type: 'one' | 'many'; localKey?: string; foreignKey?: string };

const RELATIONS: Record<string, Record<string, Relation>> = {
  clients: {
    chantiers: { table: 'chantiers', type: 'many', foreignKey: 'client_id' },
  },
  chantiers: {
    clients: { table: 'clients', type: 'one', localKey: 'client_id' },
    photos: { table: 'photos', type: 'many', foreignKey: 'chantier_id' },
  },
  ouvriers: {
    documents: { table: 'documents', type: 'many', foreignKey: 'ouvrier_id' },
  },
  factures: {
    facture_items: { table: 'facture_items', type: 'many', foreignKey: 'facture_id' },
    clients: { table: 'clients', type: 'one', localKey: 'client_id' },
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
  },
  saisies_heures: {
    ouvriers: { table: 'ouvriers', type: 'one', localKey: 'ouvrier_id' },
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
    materiel: { table: 'materiel', type: 'one', localKey: 'materiel_id' },
  },
  planning_events: {
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
    ouvriers: { table: 'ouvriers', type: 'one', localKey: 'ouvrier_id' },
    materiel: { table: 'materiel', type: 'one', localKey: 'materiel_id' },
  },
  photos: {
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
  },
  documents: {
    ouvriers: { table: 'ouvriers', type: 'one', localKey: 'ouvrier_id' },
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
  },
  rapports: {
    utilisateurs: { table: 'utilisateurs', type: 'one', localKey: 'cree_par' },
  },
  maintenances: {
    materiel: { table: 'materiel', type: 'one', localKey: 'materiel_id' },
    maintenance_types: { table: 'maintenance_types', type: 'one', localKey: 'type_id' },
    ouvriers: { table: 'ouvriers', type: 'one', localKey: 'executant_id' },
  },
  petit_materiel: {
    prets_petit_materiel: { table: 'prets_petit_materiel', type: 'many', foreignKey: 'petit_materiel_id' },
  },
  prets_petit_materiel: {
    petit_materiel: { table: 'petit_materiel', type: 'one', localKey: 'petit_materiel_id' },
    ouvriers: { table: 'ouvriers', type: 'one', localKey: 'ouvrier_id' },
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
  },
  devis: {
    devis_items: { table: 'devis_items', type: 'many', foreignKey: 'devis_id' },
    clients: { table: 'clients', type: 'one', localKey: 'client_id' },
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
  },
  journal_chantier: {
    chantiers: { table: 'chantiers', type: 'one', localKey: 'chantier_id' },
  },
};

function uid() {
  return crypto.randomUUID();
}

function loadDb(): Record<string, Row[]> {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Recrée le jeu d'exemple si le stockage est illisible.
  }
  const seed = createSeedDatabase();
  localStorage.setItem(DB_KEY, JSON.stringify(seed));
  return seed;
}

function saveDb(db: Record<string, Row[]>) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

let db = typeof localStorage === 'undefined' ? createSeedDatabase() : loadDb();

export function resetLocalDatabase() {
  db = createSeedDatabase();
  saveDb(db);
  localStorage.removeItem(FILES_KEY);
}

function tableRows(name: string): Row[] {
  if (name === 'maintenances_a_prevoir') {
    return (db.materiel || []).map((item) => {
      const hours = Number(item.machine_hours || 0);
      const next = Number(item.next_maintenance_hours || 0);
      const pct = next > 0 ? Math.round((hours / next) * 100) : 0;
      return {
        id: item.id,
        nom: item.nom,
        machine_hours: hours,
        next_maintenance_hours: item.next_maintenance_hours,
        pourcentage_utilisation: pct,
        statut: item.statut,
      };
    });
  }
  if (!db[name]) db[name] = [];
  return db[name];
}

function compare(a: any, b: any) {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === 'number' || typeof b === 'number') return Number(a) - Number(b);
  return String(a).localeCompare(String(b), 'fr');
}

function matchFilter(row: Row, filter: Filter) {
  const left = row[filter.column];
  const right = Object.prototype.hasOwnProperty.call(row, filter.value) && typeof filter.value === 'string'
    ? row[filter.value]
    : filter.value;

  switch (filter.op) {
    case 'eq': return left === filter.value || String(left) === String(filter.value);
    case 'neq': return left !== filter.value;
    case 'gt': return compare(left, right) > 0;
    case 'gte': return compare(left, right) >= 0;
    case 'lt': return compare(left, right) < 0;
    case 'lte': return compare(left, right) <= 0;
    case 'in': return Array.isArray(filter.value) && filter.value.map(String).includes(String(left));
    case 'is': return filter.value === null ? left == null : left === filter.value;
    case 'not.is': return filter.value === null ? left != null : left !== filter.value;
    case 'like':
    case 'ilike': {
      const pattern = String(filter.value).replace(/%/g, '').toLowerCase();
      return String(left ?? '').toLowerCase().includes(pattern);
    }
    default: return true;
  }
}

function parseOr(expression: string): Filter[] {
  return expression.split(',').map((part) => {
    const [column, op, ...rest] = part.split('.');
    return { column, op, value: rest.join('.') };
  });
}

function splitSelect(select: string) {
  const parts: string[] = [];
  let current = '';
  let depth = 0;
  for (const char of select) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (char === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts.filter(Boolean);
}

function embed(table: string, rows: Row[], select: string) {
  const parts = splitSelect(select.replace(/\s+/g, ' '));
  const embeds = parts
    .map((part) => {
      const match = part.match(/^([a-zA-Z0-9_]+)\((.*)\)$/);
      return match ? { name: match[1], columns: match[2] } : null;
    })
    .filter(Boolean) as { name: string; columns: string }[];

  if (embeds.length === 0) return rows;

  return rows.map((row) => {
    const next = { ...row };
    for (const embedDef of embeds) {
      const relation = RELATIONS[table]?.[embedDef.name];
      if (!relation) {
        next[embedDef.name] = relationTypeFallback(embedDef.name);
        continue;
      }
      const related = tableRows(relation.table);
      if (relation.type === 'one') {
        const found = related.find((item) => item.id === row[relation.localKey || '']);
        next[embedDef.name] = found ? pickColumns(found, embedDef.columns) : null;
      } else {
        next[embedDef.name] = related
          .filter((item) => item[relation.foreignKey || ''] === row.id)
          .map((item) => pickColumns(item, embedDef.columns));
      }
    }
    return next;
  });
}

function relationTypeFallback(name: string) {
  return name.endsWith('s') ? [] : null;
}

function pickColumns(row: Row, columns: string) {
  if (!columns || columns.trim() === '*') return { ...row };
  const picked: Row = { id: row.id };
  for (const column of columns.split(',').map((item) => item.trim()).filter(Boolean)) {
    picked[column] = row[column];
  }
  return picked;
}

class QueryBuilder implements PromiseLike<{ data: any; error: any }> {
  private table: string;
  private action: 'select' | 'insert' | 'update' | 'delete' = 'select';
  private selectClause = '*';
  private filters: Filter[] = [];
  private orFilters: Filter[][] = [];
  private orders: Order[] = [];
  private limitCount: number | null = null;
  private wantSingle = false;
  private payload: any = null;
  private returning = false;

  constructor(table: string) {
    this.table = table;
  }

  select(columns = '*') {
    this.selectClause = columns;
    this.returning = true;
    if (this.action === 'select') this.action = 'select';
    return this;
  }

  insert(payload: any) {
    this.action = 'insert';
    this.payload = payload;
    return this;
  }

  update(payload: any) {
    this.action = 'update';
    this.payload = payload;
    return this;
  }

  delete() {
    this.action = 'delete';
    return this;
  }

  eq(column: string, value: any) { this.filters.push({ column, op: 'eq', value }); return this; }
  neq(column: string, value: any) { this.filters.push({ column, op: 'neq', value }); return this; }
  gt(column: string, value: any) { this.filters.push({ column, op: 'gt', value }); return this; }
  gte(column: string, value: any) { this.filters.push({ column, op: 'gte', value }); return this; }
  lt(column: string, value: any) { this.filters.push({ column, op: 'lt', value }); return this; }
  lte(column: string, value: any) { this.filters.push({ column, op: 'lte', value }); return this; }
  in(column: string, value: any[]) { this.filters.push({ column, op: 'in', value }); return this; }
  is(column: string, value: any) { this.filters.push({ column, op: 'is', value }); return this; }
  like(column: string, value: any) { this.filters.push({ column, op: 'like', value }); return this; }
  ilike(column: string, value: any) { this.filters.push({ column, op: 'ilike', value }); return this; }
  filter(column: string, op: string, value: any) { this.filters.push({ column, op, value }); return this; }
  not(column: string, op: string, value: any) { this.filters.push({ column, op: `not.${op}`, value }); return this; }
  or(expression: string) { this.orFilters.push(parseOr(expression)); return this; }
  order(column: string, options?: { ascending?: boolean }) {
    this.orders.push({ column, ascending: options?.ascending !== false });
    return this;
  }
  limit(count: number) { this.limitCount = count; return this; }
  single() { this.wantSingle = true; this.returning = true; return this; }
  maybeSingle() { this.wantSingle = true; this.returning = true; return this; }

  then<TResult1 = { data: any; error: any }, TResult2 = never>(
    onfulfilled?: ((value: { data: any; error: any }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ) {
    return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
  }

  private matches(row: Row) {
    const base = this.filters.every((filter) => {
      if (filter.op.startsWith('not.')) {
        return !matchFilter(row, { ...filter, op: filter.op.slice(4) });
      }
      return matchFilter(row, filter);
    });
    if (!base) return false;
    return this.orFilters.every((group) => group.some((filter) => matchFilter(row, filter)));
  }

  private execute(): { data: any; error: any } {
    try {
      db = loadDb();
      if (this.action === 'insert') return this.runInsert();
      if (this.action === 'update') return this.runUpdate();
      if (this.action === 'delete') return this.runDelete();
      return this.runSelect();
    } catch (error) {
      return { data: null, error: { message: error instanceof Error ? error.message : String(error) } };
    }
  }

  private runSelect() {
    let rows = tableRows(this.table).filter((row) => this.matches(row));
    for (const order of [...this.orders].reverse()) {
      rows = [...rows].sort((a, b) => {
        const result = compare(a[order.column], b[order.column]);
        return order.ascending ? result : -result;
      });
    }
    if (this.limitCount != null) rows = rows.slice(0, this.limitCount);
    rows = embed(this.table, rows, this.selectClause);
    return this.finish(rows);
  }

  private runInsert() {
    const items = Array.isArray(this.payload) ? this.payload : [this.payload];
    const created = items.map((item) => ({
      id: item.id || uid(),
      created_at: item.created_at || new Date().toISOString(),
      updated_at: item.updated_at || new Date().toISOString(),
      ...item,
    }));
    db[this.table] = [...tableRows(this.table), ...created];
    saveDb(db);
    if (!this.returning) return { data: created, error: null };
    return this.finish(created);
  }

  private runUpdate() {
    const rows = tableRows(this.table);
    const updated: Row[] = [];
    db[this.table] = rows.map((row) => {
      if (!this.matches(row)) return row;
      const next = { ...row, ...this.payload, updated_at: new Date().toISOString() };
      updated.push(next);
      return next;
    });
    saveDb(db);
    if (!this.returning) return { data: updated, error: null };
    return this.finish(updated);
  }

  private runDelete() {
    const rows = tableRows(this.table);
    const removed = rows.filter((row) => this.matches(row));
    db[this.table] = rows.filter((row) => !this.matches(row));
    saveDb(db);
    return { data: removed, error: null };
  }

  private finish(rows: Row[]) {
    if (!this.wantSingle) return { data: rows, error: null };
    if (rows.length === 0) {
      return { data: null, error: { code: 'PGRST116', message: 'Aucune ligne trouvée' } };
    }
    return { data: rows[0], error: null };
  }
}

type AuthUser = { id: string; email: string; user_metadata?: Record<string, any> };
type Session = { user: AuthUser; access_token: string };

const authListeners = new Set<(event: string, session: Session | null) => void>();

function loadAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (raw) return JSON.parse(raw) as { email: string; password: string; userId: string }[];
  } catch {
    // Ignore
  }
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(DEMO_ACCOUNTS));
  return [...DEMO_ACCOUNTS];
}

function currentSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setSession(session: Session | null) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
  authListeners.forEach((listener) => listener(session ? 'SIGNED_IN' : 'SIGNED_OUT', session));
}

function userFromAccount(userId: string, email: string): AuthUser {
  const profile = (db.utilisateurs || []).find((item) => item.id === userId);
  return {
    id: userId,
    email,
    user_metadata: profile ? { nom: profile.nom, prenom: profile.prenom, role: profile.role } : {},
  };
}

function loadFiles(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(FILES_KEY) || '{}');
  } catch {
    return {};
  }
}

export function createLocalClient() {
  return {
    from(table: string) {
      return new QueryBuilder(table);
    },
    rpc(fn: string) {
      if (fn === 'is_maintenance_needed') return Promise.resolve({ data: false, error: null });
      if (fn === 'calculate_next_maintenance_date') {
        const date = new Date();
        date.setDate(date.getDate() + 30);
        return Promise.resolve({ data: date.toISOString().slice(0, 10), error: null });
      }
      return Promise.resolve({ data: null, error: null });
    },
    channel() {
      const channel = {
        on() { return channel; },
        subscribe() { return channel; },
        unsubscribe() { return Promise.resolve('ok'); },
      };
      return channel;
    },
    removeChannel() {
      return Promise.resolve('ok');
    },
    auth: {
      async getSession() {
        return { data: { session: currentSession() }, error: null };
      },
      onAuthStateChange(callback: (event: string, session: Session | null) => void) {
        authListeners.add(callback);
        return { data: { subscription: { unsubscribe: () => authListeners.delete(callback) } } };
      },
      async signInWithPassword({ email, password }: { email: string; password: string }) {
        const account = loadAccounts().find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
        if (!account) return { data: { session: null, user: null }, error: { message: 'Identifiants incorrects' } };
        const session = { user: userFromAccount(account.userId, account.email), access_token: 'local' };
        setSession(session);
        return { data: { session, user: session.user }, error: null };
      },
      async signUp({ email, password, options }: { email: string; password: string; options?: { data?: Record<string, any> } }) {
        const accounts = loadAccounts();
        if (accounts.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
          return { data: { session: null, user: null }, error: { message: 'Un compte existe déjà avec cet email' } };
        }
        const userId = uid();
        db = loadDb();
        db.utilisateurs = [
          ...(db.utilisateurs || []),
          {
            id: userId,
            nom: options?.data?.nom || 'Nouveau',
            prenom: options?.data?.prenom || 'Compte',
            email,
            role: 'employe',
            derniere_connexion: new Date().toISOString(),
            actif: true,
            permissions: ['read'],
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ];
        saveDb(db);
        accounts.push({ email, password, userId });
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
        const session = { user: userFromAccount(userId, email), access_token: 'local' };
        setSession(session);
        return { data: { session, user: session.user }, error: null };
      },
      async signOut() {
        setSession(null);
        return { error: null };
      },
      async resetPasswordForEmail() {
        return { data: {}, error: null };
      },
    },
    storage: {
      from() {
        return {
          async upload(path: string, file: File, options?: { onUploadProgress?: (progress: { loaded: number; total: number }) => void }) {
            const dataUrl = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result));
              reader.onerror = () => reject(reader.error);
              reader.readAsDataURL(file);
            });
            options?.onUploadProgress?.({ loaded: file.size, total: file.size });
            const files = loadFiles();
            files[path] = dataUrl;
            localStorage.setItem(FILES_KEY, JSON.stringify(files));
            return { data: { path }, error: null };
          },
          getPublicUrl(path: string) {
            const files = loadFiles();
            return { data: { publicUrl: files[path] || '' } };
          },
        };
      },
    },
  };
}
