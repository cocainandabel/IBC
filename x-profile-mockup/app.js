const PLACEHOLDER_COPY = [
  {
    pinned: true,
    text: "[Placeholder tweet copy — pinned post 1. Final text was not provided.]",
    comments: 200,
    likes: 500,
    retweets: 100,
    impressions: 1000000
  },
  {
    pinned: false,
    text: "[Placeholder tweet copy — post 2. Final text was not provided.]",
    comments: 50,
    likes: 100,
    retweets: 30,
    impressions: 120000
  },
  {
    pinned: false,
    text: "[Placeholder tweet copy — post 3. Final text was not provided.]",
    comments: 60,
    likes: 120,
    retweets: 30,
    impressions: 150000
  },
  {
    pinned: false,
    text: "[Placeholder tweet copy — post 4. Final text was not provided.]",
    comments: 45,
    likes: 90,
    retweets: 25,
    impressions: 150000
  },
  {
    pinned: false,
    text: "[Placeholder tweet copy — post 5. Final text was not provided.]",
    comments: 70,
    likes: 125,
    retweets: 35,
    impressions: 220000
  }
];

const ICONS = {
  reply: `<svg viewBox="0 0 24 24" width="18.75" height="18.75" aria-hidden="true"><path fill="currentColor" d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067C5.27 17.61 1.751 14.19 1.751 10zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01L11 16v2.57l5.646-3.13A6.13 6.13 0 0020.25 10.13 6.13 6.13 0 0014.12 4H9.756z"/></svg>`,
  repost: `<svg viewBox="0 0 24 24" width="18.75" height="18.75" aria-hidden="true"><path fill="currentColor" d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>`,
  like: `<svg viewBox="0 0 24 24" width="18.75" height="18.75" aria-hidden="true"><path fill="currentColor" d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>`,
  views: `<svg viewBox="0 0 24 24" width="18.75" height="18.75" aria-hidden="true"><path fill="currentColor" d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"/></svg>`,
  bookmark: `<svg viewBox="0 0 24 24" width="18.75" height="18.75" aria-hidden="true"><path fill="currentColor" d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5zM6.5 4c-.276 0-.5.22-.5.5v14.56l6-4.29 6 4.29V4.5c0-.28-.224-.5-.5-.5h-11z"/></svg>`,
  share: `<svg viewBox="0 0 24 24" width="18.75" height="18.75" aria-hidden="true"><path fill="currentColor" d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M14.5 2.5l7 7-1.4 1.4-1.05-1.05-4.2 4.2.7 3.15-1.5 1.5-3.05-3.05L4.7 21.7 3.3 20.3l6.05-6.05L6.3 11.2l1.5-1.5 3.15.7 4.2-4.2L14.1 5.15 14.5 2.5z"/></svg>`
};

function formatXCount(value) {
  if (value >= 1000000) {
    const millions = value / 1000000;
    return Number.isInteger(millions) ? `${millions}M` : `${millions.toFixed(1)}M`;
  }
  if (value >= 10000) {
    const thousands = value / 1000;
    return Number.isInteger(thousands) ? `${thousands}K` : `${thousands.toFixed(1)}K`;
  }
  if (value >= 1000) {
    return value.toLocaleString("en-US");
  }
  return String(value);
}

function action(kind, label, count, extraClass) {
  const shown = count == null ? "" : `<span>${formatXCount(count)}</span>`;
  const aria = count == null ? label : `${label}: ${count.toLocaleString("en-US")}`;
  return `<span class="action ${extraClass || ""}" aria-label="${aria}">${ICONS[kind]}${shown}</span>`;
}

function renderTweet(tweet, index) {
  const pin = tweet.pinned
    ? `<p class="pinned-label">${ICONS.pin} Pinned</p>`
    : "";

  return `
    <article class="tweet" data-tweet="${index + 1}">
      ${pin}
      <div class="tweet-body">
        <img class="tweet-avatar" src="./assets/avatar.png" alt="" />
        <div class="tweet-main">
          <p class="tweet-head">
            <strong>Attention Company</strong>
            <span class="muted">@AttnCompany</span>
            <span class="muted">·</span>
            <span class="muted">Placeholder date</span>
          </p>
          <p class="tweet-text">${tweet.text}</p>
          <div class="tweet-actions">
            ${action("reply", "Replies", tweet.comments)}
            ${action("repost", "Reposts", tweet.retweets)}
            ${action("like", "Likes", tweet.likes, "like")}
            ${action("views", "Views", tweet.impressions)}
            ${action("bookmark", "Bookmark")}
            ${action("share", "Share")}
          </div>
        </div>
      </div>
    </article>
  `;
}

document.getElementById("timeline").innerHTML = PLACEHOLDER_COPY.map(renderTweet).join("");
