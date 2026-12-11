const FACEBOOK_PAGE_ID = "61556280427238";

function facebookPermalink(storyFbid) {
  return `https://www.facebook.com/permalink.php?story_fbid=${storyFbid}&id=${FACEBOOK_PAGE_ID}`;
}

function facebookPostEmbedSrc(storyFbid) {
  return `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(
    facebookPermalink(storyFbid),
  )}&show_text=true&width=500`;
}

const FACEBOOK_ANNOUNCEMENT_POSTS = [
  {
    storyFbid:
      "pfbid0DEsv1iZjYEHUKTGHEdHDoffKzPqGC9EzaXnjNXTStz59feWctvbrwv4nzgmRSHeTl",
    embedHeight: 245,
  },
  {
    storyFbid:
      "pfbid02ueXU6Wdy5TRmkLYoyceDG2qiwPHCmg3KcV4GfJJ9rH49Yk99JYRcSkPnw6KFHXSVl",
    embedHeight: 451,
  },
].map((post) => ({
  ...post,
  permalink: facebookPermalink(post.storyFbid),
  embedSrc: facebookPostEmbedSrc(post.storyFbid),
}));

const FACEBOOK_STORY_FBID = FACEBOOK_ANNOUNCEMENT_POSTS[0].storyFbid;
const FACEBOOK_PERMALINK = FACEBOOK_ANNOUNCEMENT_POSTS[0].permalink;
const FACEBOOK_POST_EMBED_SRC = FACEBOOK_ANNOUNCEMENT_POSTS[0].embedSrc;

const CLOSURE_HEADLINE = "Throwbacks Arcade will not be reopening.";

const CLOSURE_LEAD =
  "After an incredible run in downtown Culpeper, we are permanently closed and will not reopen at a new location. Thank you to everyone who played, celebrated, and supported us along the way.";

const CLOSURE_CTA =
  "Read our full announcement on Facebook for details and gratitude from our team.";

module.exports = {
  CLOSURE_CTA,
  CLOSURE_HEADLINE,
  CLOSURE_LEAD,
  FACEBOOK_ANNOUNCEMENT_POSTS,
  FACEBOOK_PAGE_ID,
  FACEBOOK_PERMALINK,
  FACEBOOK_POST_EMBED_SRC,
  FACEBOOK_STORY_FBID,
};