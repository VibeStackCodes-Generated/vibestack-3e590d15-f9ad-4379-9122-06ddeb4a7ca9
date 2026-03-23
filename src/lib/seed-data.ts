import { Snippet } from './types';

export const seedSnippets: Snippet[] = [
  {
    id: '1',
    title: 'Debounce Function',
    language: 'javascript',
    code: `function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Usage
const debouncedSearch = debounce((query) => {
  console.log('Searching for:', query);
  fetchResults(query);
}, 300);`,
    tags: ['utility', 'performance', 'events'],
    createdAt: new Date('2025-12-15'),
    updatedAt: new Date('2025-12-15'),
    favorite: true,
  },
  {
    id: '2',
    title: 'Array Flatten Deep',
    language: 'javascript',
    code: `function flattenDeep(arr) {
  return arr.reduce((acc, val) => {
    if (Array.isArray(val)) {
      return acc.concat(flattenDeep(val));
    }
    return acc.concat(val);
  }, []);
}

// Usage
const nested = [1, [2, [3, [4]], 5]];
console.log(flattenDeep(nested));
// Output: [1, 2, 3, 4, 5]`,
    tags: ['array', 'utility', 'recursion'],
    createdAt: new Date('2025-11-20'),
    updatedAt: new Date('2025-11-20'),
    favorite: false,
  },
  {
    id: '3',
    title: 'Flask REST API Endpoint',
    language: 'python',
    code: `from flask import Flask, jsonify, request
from functools import wraps

app = Flask(__name__)

def require_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token or not validate_token(token):
            return jsonify({'error': 'Unauthorized'}), 401
        return f(*args, **kwargs)
    return decorated

@app.route('/api/users', methods=['GET'])
@require_auth
def get_users():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    users = User.query.paginate(page=page, per_page=per_page)
    return jsonify({
        'users': [u.to_dict() for u in users.items],
        'total': users.total,
        'pages': users.pages
    })`,
    tags: ['api', 'flask', 'authentication'],
    createdAt: new Date('2025-10-05'),
    updatedAt: new Date('2025-10-05'),
    favorite: true,
  },
  {
    id: '4',
    title: 'Python List Comprehension Patterns',
    language: 'python',
    code: `# Filter and transform
even_squares = [x**2 for x in range(20) if x % 2 == 0]

# Nested comprehension - flatten matrix
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [num for row in matrix for num in row]

# Dictionary comprehension
word_lengths = {word: len(word) for word in ['hello', 'world', 'python']}

# Set comprehension with condition
unique_lengths = {len(word) for word in ['hi', 'hey', 'hello', 'yo']}

# Generator expression (memory efficient)
sum_of_squares = sum(x**2 for x in range(1000000))

# Conditional expression in comprehension
labels = ['even' if x % 2 == 0 else 'odd' for x in range(10)]`,
    tags: ['comprehension', 'patterns', 'beginner'],
    createdAt: new Date('2025-09-18'),
    updatedAt: new Date('2025-09-18'),
    favorite: false,
  },
  {
    id: '5',
    title: 'CSS Grid Dashboard Layout',
    language: 'css',
    code: `.dashboard {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-template-rows: 64px 1fr;
  grid-template-areas:
    "sidebar header"
    "sidebar main";
  height: 100vh;
  gap: 0;
}

.sidebar {
  grid-area: sidebar;
  background: var(--surface-dark);
  border-right: 1px solid var(--border);
  overflow-y: auto;
}

.header {
  grid-area: header;
  display: flex;
  align-items: center;
  padding: 0 24px;
  border-bottom: 1px solid var(--border);
}

.main {
  grid-area: main;
  overflow-y: auto;
  padding: 24px;
}

@media (max-width: 768px) {
  .dashboard {
    grid-template-columns: 1fr;
    grid-template-rows: 64px 1fr;
    grid-template-areas:
      "header"
      "main";
  }
  .sidebar { display: none; }
}`,
    tags: ['grid', 'layout', 'responsive'],
    createdAt: new Date('2025-08-22'),
    updatedAt: new Date('2025-08-22'),
    favorite: true,
  },
  {
    id: '6',
    title: 'Glassmorphism Card',
    language: 'css',
    code: `.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}`,
    tags: ['glassmorphism', 'effects', 'card'],
    createdAt: new Date('2025-07-10'),
    updatedAt: new Date('2025-07-10'),
    favorite: false,
  },
  {
    id: '7',
    title: 'Complex JOIN with Aggregation',
    language: 'sql',
    code: `SELECT
  d.department_name,
  COUNT(e.employee_id) AS total_employees,
  ROUND(AVG(e.salary), 2) AS avg_salary,
  MAX(e.salary) AS max_salary,
  MIN(e.salary) AS min_salary
FROM departments d
LEFT JOIN employees e ON d.department_id = e.department_id
LEFT JOIN (
  SELECT employee_id, COUNT(*) AS project_count
  FROM project_assignments
  WHERE status = 'active'
  GROUP BY employee_id
) pa ON e.employee_id = pa.employee_id
WHERE d.is_active = TRUE
GROUP BY d.department_id, d.department_name
HAVING COUNT(e.employee_id) > 5
ORDER BY avg_salary DESC
LIMIT 10;`,
    tags: ['join', 'aggregation', 'analytics'],
    createdAt: new Date('2025-06-14'),
    updatedAt: new Date('2025-06-14'),
    favorite: false,
  },
  {
    id: '8',
    title: 'Window Functions for Rankings',
    language: 'sql',
    code: `SELECT
  employee_name,
  department,
  salary,
  ROW_NUMBER() OVER (ORDER BY salary DESC) AS overall_rank,
  RANK() OVER (
    PARTITION BY department
    ORDER BY salary DESC
  ) AS dept_rank,
  DENSE_RANK() OVER (
    PARTITION BY department
    ORDER BY salary DESC
  ) AS dept_dense_rank,
  salary - LAG(salary) OVER (
    PARTITION BY department
    ORDER BY salary DESC
  ) AS salary_diff_from_prev,
  ROUND(
    salary * 100.0 / SUM(salary) OVER (PARTITION BY department),
    2
  ) AS pct_of_dept_total
FROM employees
WHERE is_active = TRUE
ORDER BY department, salary DESC;`,
    tags: ['window-functions', 'ranking', 'analytics'],
    createdAt: new Date('2025-05-30'),
    updatedAt: new Date('2025-05-30'),
    favorite: true,
  },
  {
    id: '9',
    title: 'Docker Deploy Script',
    language: 'shell',
    code: '#!/bin/bash\nset -euo pipefail\n\nAPP_NAME="myapp"\nREGISTRY="ghcr.io/myorg"\nTAG=$(git rev-parse --short HEAD)\nENV=${1:-staging}\n\necho "🚀 Deploying $APP_NAME:$TAG to $ENV"\n\n# Build and tag\ndocker build \\\n  --build-arg NODE_ENV=production \\\n  --build-arg BUILD_DATE=$(date -u +"%Y-%m-%dT%H:%M:%SZ") \\\n  -t $REGISTRY/$APP_NAME:$TAG \\\n  -t $REGISTRY/$APP_NAME:latest .\n\n# Push to registry\ndocker push $REGISTRY/$APP_NAME:$TAG\ndocker push $REGISTRY/$APP_NAME:latest\n\n# Deploy via kubectl\nkubectl set image deployment/$APP_NAME \\\n  $APP_NAME=$REGISTRY/$APP_NAME:$TAG \\\n  --namespace=$ENV\n\n# Wait for rollout\nkubectl rollout status deployment/$APP_NAME \\\n  --namespace=$ENV \\\n  --timeout=300s\n\necho "✅ Deployed $APP_NAME:$TAG to $ENV successfully"',
    tags: ['docker', 'deploy', 'kubernetes'],
    createdAt: new Date('2025-04-12'),
    updatedAt: new Date('2025-04-12'),
    favorite: false,
  },
  {
    id: '10',
    title: 'Git Cleanup Branches',
    language: 'shell',
    code: '#!/bin/bash\n# Remove merged local branches (except main/develop)\ngit branch --merged main | \\\n  grep -vE "^\\\\*|main|develop|master" | \\\n  xargs -r git branch -d\n\n# Prune remote tracking branches\ngit remote prune origin\n\n# List branches sorted by last commit date\ngit for-each-ref --sort=-committerdate refs/heads/ \\\n  --format=\'%(committerdate:short) %(refname:short) %(subject)\' | \\\n  head -20\n\n# Find large files in git history\ngit rev-list --objects --all | \\\n  git cat-file --batch-check=\'%(objecttype) %(objectname) %(objectsize) %(rest)\' | \\\n  sed -n \'s/^blob //p\' | \\\n  sort -rnk2 | \\\n  head -10\n\necho "🧹 Branch cleanup complete"',
    tags: ['git', 'cleanup', 'maintenance'],
    createdAt: new Date('2025-03-08'),
    updatedAt: new Date('2025-03-08'),
    favorite: false,
  },
  {
    id: '11',
    title: 'Promise.all with Error Handling',
    language: 'javascript',
    code: `async function fetchAllData(endpoints) {
  const results = await Promise.allSettled(
    endpoints.map(async (url) => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}: \${url}\`);
      }
      return response.json();
    })
  );

  const successful = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);

  const failed = results
    .filter(r => r.status === 'rejected')
    .map(r => r.reason.message);

  if (failed.length > 0) {
    console.warn('Some requests failed:', failed);
  }

  return { successful, failed };
}

// Usage
const { successful, failed } = await fetchAllData([
  '/api/users',
  '/api/posts',
  '/api/comments'
]);`,
    tags: ['async', 'promises', 'error-handling'],
    createdAt: new Date('2026-01-10'),
    updatedAt: new Date('2026-01-10'),
    favorite: true,
  },
  {
    id: '12',
    title: 'CSS Custom Scrollbar',
    language: 'css',
    code: `/* Modern custom scrollbar */
.custom-scroll {
  scrollbar-width: thin;
  scrollbar-color: var(--thumb) var(--track);
}

.custom-scroll::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.custom-scroll::-webkit-scrollbar-track {
  background: var(--track, #1a1a2e);
  border-radius: 4px;
}

.custom-scroll::-webkit-scrollbar-thumb {
  background: var(--thumb, #333355);
  border-radius: 4px;
  border: 2px solid var(--track, #1a1a2e);
}

.custom-scroll::-webkit-scrollbar-thumb:hover {
  background: var(--thumb-hover, #4a4a6a);
}

/* Hide scrollbar but keep functionality */
.scroll-hidden {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scroll-hidden::-webkit-scrollbar {
  display: none;
}`,
    tags: ['scrollbar', 'customization', 'ui'],
    createdAt: new Date('2026-02-05'),
    updatedAt: new Date('2026-02-05'),
    favorite: false,
  }
];