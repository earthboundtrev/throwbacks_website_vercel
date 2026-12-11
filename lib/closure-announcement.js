const FACEBOOK_STORY_FBID =
  "pfbid0DEsv1iZjYEHUKTGHEdHDoffKzPqGC9EzaXnjNXTStz59feWctvbrwv4nzgmRSHeTl";
const FACEBOOK_PAGE_ID = "61556280427238";

const FACEBOOK_PERMALINK = `https://www.facebook.com/permalink.php?story_fbid=${FACEBOOK_STORY_FBID}&id=${FACEBOOK_PAGE_ID}`;

const FACEBOOK_POST_EMBED_SRC = `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(
  FACEBOOK_PERMALINK,
)}&show_text=true&width=500`;

const CLOSURE_HEADLINE = "Throwbacks Arcade will not be reopening.";

const CLOSURE_LEAD =
  "After an incredible run in downtown Culpeper, we are permanently closed and will not reopen at a new location. Thank you to everyone who played, celebrated, and supported us along the way.";

const CLOSURE_CTA =
  "Read our full announcement on Facebook for details and gratitude from our team.";

module.exports = {
  CLOSURE_CTA,
  CLOSURE_HEADLINE,
  CLOSURE_LEAD,
  FACEBOOK_PAGE_ID,
  FACEBOOK_PERMALINK,
  FACEBOOK_POST_EMBED_SRC,
  FACEBOOK_STORY_FBID,
};