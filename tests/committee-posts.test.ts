import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { COMMITTEE_POSTS, sortByPost } from "../config/committee-posts.ts";

test("committees follow the Instagram order, unposted ones stay last in admin order", () => {
  const input = ["new-b", "unfccc", "new-a", "court", "tbmm"].map((slug) => ({ slug }));
  assert.deepEqual(sortByPost(input).map((item) => item.slug), ["tbmm", "court", "unfccc", "new-b", "new-a"]);
});

test("every committee post has its image", () => {
  for (const post of COMMITTEE_POSTS) assert.ok(existsSync(`public${post.image}`), post.image);
});
