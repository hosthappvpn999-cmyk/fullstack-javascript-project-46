install:
	npm install

test:
	npm test

lint:
	npx oxlint && npx oxfmt --check

test-coverage:
	npm run test:coverage
