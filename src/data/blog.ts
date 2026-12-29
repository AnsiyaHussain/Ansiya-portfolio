export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: 'Python' | 'Django' | 'React' | 'REST APIs' | 'Software Engineering' | 'System Design' | 'Deployments'
  publishedAt: string
  readTime: string
}

export const blogData: BlogPost[] = [
  {
    id: 'django-redis-caching',
    title: 'Advanced Django Caching Strategies with Redis',
    excerpt: 'How to drastically reduce database loads and accelerate response times to sub-50ms using layered caching patterns.',
    category: 'Django',
    publishedAt: 'May 12, 2026',
    readTime: '5 min read',
    content: `
Caching is one of the most effective ways to scale an enterprise backend. When building API endpoints with Django, hitting the database for every single read operation introduces unnecessary overhead and latency. 

By integrating **Redis** as an in-memory database caching layer, we can bypass database reads for slow, complex, or frequently read querysets.

### Layered Caching Pattern

In a typical production environment, you should implement caching at three distinct layers:
1. **API View Caching**: Caching entire JSON responses.
2. **Template/Relational Caching**: Caching structured sub-objects.
3. **Database Queryset Caching**: Caching raw database query results.

Here is a snippet demonstrating how to implement a cache-aside pattern on a Django REST Framework serializer view:

\`\`\`python
from django.core.cache import cache
from rest_framework.views import APIView
from rest_framework.response import Response

class CachedProductListView(APIView):
    def get(self, request):
        cache_key = "product_list_all"
        cached_data = cache.get(cache_key)
        
        if cached_data:
            # Cache hit
            return Response(cached_data)
            
        # Cache miss - fetch from DB
        products = Product.objects.select_related('category').all()
        serializer = ProductSerializer(products, many=True)
        data = serializer.data
        
        # Save to Redis for 1 hour (3600 seconds)
        cache.set(cache_key, data, timeout=3600)
        return Response(data)
\`\`\`

### Cache Invalidation Strategies

Caching is easy; invalidation is hard. When a product is updated, deleted, or created, the cache must be purged immediately to prevent stale data.

Using **Django Signals**, you can automate invalidation:

\`\`\`python
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from django.core.cache import cache

@receiver([post_save, post_delete], sender=Product)
def invalidate_product_cache(sender, instance, **kwargs):
    cache.delete("product_list_all")
    # Also invalidate specific product detail cache if exists
    cache.delete(f"product_detail_{instance.id}")
\`\`\`

By incorporating these techniques, we reduced average response times for our catalog requests from **340ms to 24ms**, achieving stable performance even under heavy loads.
`
  },
  {
    id: 'solving-n-plus-1-drf',
    title: 'Mastering the N+1 Query Problem in Django REST Framework',
    excerpt: 'Analyze SQL execution pipelines, detect relational bottlenecks, and optimize query layouts with pre-fetching.',
    category: 'REST APIs',
    publishedAt: 'June 02, 2026',
    readTime: '6 min read',
    content: `
The N+1 query bug is the silent killer of relational databases. It occurs when your application executes one initial query to fetch a list of parent rows (1), followed by additional individual queries for each parent row to fetch its children (N).

In Django REST Framework, this happens automatically when a serializer tries to resolve a nested relation without pre-loading relationships.

### The Bottleneck Example

Assume you have an API that lists authors and their books. If you serialise books directly, Django will query the Book table separately for *every single author*:

\`\`\`python
# Bad view code - Triggers N+1 queries
class AuthorListView(ListAPIView):
    queryset = Author.objects.all() # Relational columns are not loaded!
    serializer_class = AuthorSerializer
\`\`\`

If there are 100 authors, Django will make **101 queries** to the database!

### The Solution: select_related vs. prefetch_related

Django offers two primary methods to optimize query counts:

1. **select_related**: Performs a SQL JOIN in a single query. Best for "forward" or "one-to-one" relationships (ForeignKeys, OneToOneKeys).
2. **prefetch_related**: Performs a separate SQL lookup for children and does the joining in Python memory. Best for "reverse" or "many-to-many" relationships (Many-to-Many, reverse ForeignKeys).

Here is the optimized setup:

\`\`\`python
# Optimized view code - Executes exactly 2 SQL queries instead of 101!
class AuthorListView(ListAPIView):
    queryset = Author.objects.prefetch_related('books').select_related('profile').all()
    serializer_class = AuthorSerializer
\`\`\`

### Verification via django-debug-toolbar

Always inspect SQL queries during development. You can also write assertion tests using \`django.test.utils.CaptureQueriesContext\` in your unit tests:

\`\`\`python
from django.test.utils import CaptureQueriesContext
from django.db import connection

def test_author_api_query_count(self):
    with CaptureQueriesContext(connection) as ctx:
        response = self.client.get('/api/authors/')
    
    # Assert query count remains constant regardless of author count
    self.assertLessEqual(len(ctx.captured_queries), 3)
\`\`\`

By proactively auditing database transactions, you keep backend workloads light and scale API endpoints to support large production catalogs.
`
  },
  {
    id: 'react-19-architecture',
    title: 'React 19 Server Components and Suspense: A New Frontend Era',
    excerpt: 'An in-depth exploration of hydration patterns, async transitions, action hooks, and compiler optimization in React 19.',
    category: 'React',
    publishedAt: 'June 25, 2026',
    readTime: '4 min read',
    content: `
React 19 represents a major paradigm shift. With the stable release of the new compiler (React Compiler), automated ref memoization, and first-class async transitions, the way frontend developers structure application states has drastically evolved.

In this article, we look at the core additions and how they change our development architecture.

### React Compiler (automatic memoization)

Historically, optimizing React renders required writing tedious, error-prone \`useMemo\` and \`useCallback\` wrappers to prevent unnecessary component redraws. 

React 19 introduces the **React Compiler**, an offline tool that compiles your JavaScript code and automatically inserts memoization optimizations. You no longer need:
* \`useMemo(() => compute(x), [x])\`
* \`useCallback(() => clickHandler(), [])\`

The compiler understands Javascript semantics and automatically binds references, freeing you to focus on design logic instead of performance tweaks.

### Introducing Actions and \`useActionState\`

Managing loading indicators, form error messages, and async state changes during forms submittals has traditionally required complex local variables.

React 19 introduces **Actions** to handle async transactions elegantly, alongside the new \`useActionState\` hook:

\`\`\`typescript
import { useActionState } from 'react';

async function updateProfile(prevState: any, formData: FormData) {
  try {
    const response = await fetch('/api/profile', {
      method: 'POST',
      body: formData
    });
    const result = await response.json();
    return { success: true, user: result };
  } catch (err) {
    return { success: false, error: 'Failed to save profile details' };
  }
}

function ProfileForm() {
  // useActionState handles loading state (isPending) and action values automatically
  const [state, formAction, isPending] = useActionState(updateProfile, null);

  return (
    <form action={formAction} className="space-y-4">
      <input name="username" type="text" className="input-field" required />
      
      {state?.error && <p className="text-red-500">{state.error}</p>}
      
      <button type="submit" disabled={isPending} className="btn-primary">
        {isPending ? 'Saving...' : 'Update Details'}
      </button>
    </form>
  );
}
\`\`\`

This standardizes forms workflows, removes loading indicators boilerplate, and matches backend API responses seamlessly.
`
  },
  {
    id: 'system-design-rate-limiting',
    title: 'Designing Robust Rate Limiters for High-Traffic REST APIs',
    excerpt: 'Comparing Token Bucket, Leaky Bucket, and Sliding Window log algorithms to shield production services.',
    category: 'System Design',
    publishedAt: 'July 01, 2026',
    readTime: '8 min read',
    content: `
Rate limiting is a core pillar of application security. Without throttling, a public API gateway is susceptible to DDoS attacks, credential stuffing, scraping bots, and service crashes.

In this deep dive, we compare the primary rate-limiting algorithms and implement a Redis-backed Sliding Window Counter.

### Rate Limiting Algorithms

1. **Token Bucket**: Standard algorithm. Users are granted tokens at a fixed rate. Requests deduct tokens. Allows temporary burst traffic.
2. **Leaky Bucket**: Requests enter a queue and are processed at a constant speed. Limits bursts, guaranteeing smooth egress traffic.
3. **Sliding Window Log**: Stores exact request timestamps in a sorted set. Extremely accurate but memory-intensive.
4. **Sliding Window Counter**: Hybrid model. Groups requests into fixed time blocks but calculates usage dynamically. Very memory efficient.

### Implementing Sliding Window Counter in Redis

By utilizing Redis sorted sets (\`ZSET\`), we can create an atomic sliding window rate limiter. The algorithm consists of:
* Deleting timestamp records older than the sliding window boundary.
* Counting active timestamps in the set.
* Denying requests if count exceeds the limit.
* Adding the current timestamp to the set.

Here is Python/Django pseudocode for this operations:

\`\`\`python
import time
import redis
from django.conf import settings

class SlidingWindowLimiter:
    def __init__(self, key_prefix="rate_limit", limit=100, window_secs=60):
        self.r = redis.StrictRedis(host='localhost', port=6379, db=0)
        self.limit = limit
        self.window_secs = window_secs
        self.key_prefix = key_prefix

    def is_allowed(self, client_ip):
        key = f"{self.key_prefix}:{client_ip}"
        now = time.time()
        clear_before = now - self.window_secs
        
        # Use Redis transaction pipeline to ensure atomicity
        pipe = self.r.pipeline()
        
        # Remove old requests
        pipe.zremrangebyscore(key, 0, clear_before)
        # Count remaining requests in this window
        pipe.zcard(key)
        # Add current request timestamp
        pipe.zadd(key, {str(now): now})
        # Set expiry to auto-clean keys
        pipe.expire(key, self.window_secs)
        
        # Execute transactions
        _, request_count, _, _ = pipe.execute()
        
        if request_count > self.limit:
            return False, request_count
        return True, request_count
\`\`\`

This implementation operates with \`O(log(N) + M)\` complexity and allows us to verify incoming requests inside a high-throughput API gateway with minimal memory overhead.
`
  }
]
