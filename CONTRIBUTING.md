# Contributing to PlexKit

Thank you for your interest in contributing to PlexKit! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js 18 or higher
- Yarn 4.x (Berry)

### Getting Started

1. Clone the repository:
```bash
git clone https://github.com/yourusername/plexkit.git
cd plexkit
```

2. Install dependencies:
```bash
yarn install
```

3. Build all packages:
```bash
yarn build
```

4. Run tests:
```bash
yarn test
```

## Project Structure

PlexKit is a Yarn workspace monorepo with two main packages:

```
plexkit/
├── packages/
│   ├── core/       # Core HTTP client and utilities
│   └── client/     # High-level API client
├── examples/       # Usage examples
└── package.json    # Root package.json
```

### Core Package

The `@plexkit/core` package contains:
- HTTP client utilities
- Session management
- Error classes
- Base functionality used by the client package

**Location:** `packages/core/`

### Client Package

The `@plexkit/client` package contains:
- Resource classes (Library, Movie, TV, Music, Playlist)
- Valibot schemas for validation
- Main PlexClient class

**Location:** `packages/client/`

## Development Workflow

### Adding a New Resource

When adding a new resource (e.g., Photos, Collections):

1. **Create schemas** in `packages/client/src/schemas/`:
```typescript
// packages/client/src/schemas/photos.ts
import * as v from 'valibot';
import { MediaContainerSchema, MetadataBaseSchema } from './common.js';

export const PhotoMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  // Add photo-specific fields
});

export const PhotosResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(PhotoMetadataSchema)),
  }),
});
```

2. **Create resource class** in `packages/client/src/resources/`:
```typescript
// packages/client/src/resources/photos.ts
import { get } from '@plexkit/core';
import { PhotosResponseSchema, type PhotosResponse } from '../schemas/photos.js';

export class Photo {
  async getAll(sectionId: string): Promise<PhotosResponse> {
    return get(
      `/library/sections/${sectionId}/all`,
      { type: 13 }, // 13 = photo type
      PhotosResponseSchema
    );
  }
}
```

3. **Add to PlexClient** in `packages/client/src/client.ts`:
```typescript
import { Photo } from './resources/photos.js';

export class PlexClient {
  public readonly photo: Photo;

  constructor(token: string, baseUrl: string) {
    // ...
    this.photo = new Photo();
  }
}
```

4. **Export from index** in `packages/client/src/index.ts`:
```typescript
export { Photo } from './resources/photos.js';
export * from './schemas/photos.js';
```

5. **Write tests** in `packages/client/src/resources/photos.test.ts`

### Writing Tests

We use Vitest and MSW for testing:

```typescript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { SessionManager } from '@plexkit/core';
import { Photo } from '../src/resources/photos';

const server = setupServer();

describe('Photo Resource', () => {
  let photo: Photo;

  beforeEach(() => {
    SessionManager.resetInstance();
    SessionManager.getInstance().setSession('test-token', 'http://localhost:32400');
    photo = new Photo();
    server.listen({ onUnhandledRequest: 'error' });
  });

  afterEach(() => {
    server.resetHandlers();
    server.close();
  });

  it('should get all photos', async () => {
    server.use(
      http.get('http://localhost:32400/library/sections/1/all', () => {
        return HttpResponse.json({
          MediaContainer: {
            size: 1,
            Metadata: [
              {
                ratingKey: '1',
                key: '/library/metadata/1',
                type: 'photo',
                title: 'Test Photo',
              },
            ],
          },
        });
      })
    );

    const result = await photo.getAll('1');
    expect(result.MediaContainer.size).toBe(1);
  });
});
```

### Code Style

- Use TypeScript strict mode
- Follow ESLint rules
- Use Valibot for all schema definitions
- Add JSDoc comments for public APIs
- Keep functions focused and single-purpose

### Commit Messages

Follow conventional commits format:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `test:` Test changes
- `refactor:` Code refactoring
- `chore:` Build/tooling changes

Examples:
```
feat(client): add Photo resource for managing photo libraries
fix(core): handle empty response bodies correctly
docs: update README with new Photo resource examples
test(client): add tests for playlist reordering
```

## Testing

### Running Tests

```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test --watch

# Run tests with coverage
yarn test:coverage

# Run tests for specific package
yarn workspace @plexkit/core test
yarn workspace @plexkit/client test
```

### Writing Tests

- Test all public methods
- Test error cases
- Use MSW to mock HTTP requests
- Reset session manager in `beforeEach`
- Clean up MSW server in `afterEach`

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Make your changes
4. Add/update tests
5. Ensure tests pass: `yarn test`
6. Ensure types are correct: `yarn typecheck`
7. Commit your changes with conventional commit messages
8. Push to your fork: `git push origin feat/my-feature`
9. Create a pull request

### Pull Request Checklist

- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] All tests passing
- [ ] Types are correct
- [ ] Code follows style guidelines
- [ ] Commit messages follow conventional commits

## Documentation

When adding features:

1. Update relevant README files
2. Add JSDoc comments to public APIs
3. Add examples to `examples/` directory
4. Update CHANGELOG.md

## Questions?

If you have questions or need help, feel free to:

- Open an issue for bugs or feature requests
- Start a discussion for questions or ideas
- Reach out to the maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
