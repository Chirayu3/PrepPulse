import supabase from "./supabaseClient";

/* Fetches all DSA topics for dropdowns and filters */
export async function getTopics() {

    const { data, error } = await supabase
        .from("topics")
        .select("id, name")
        .order("name", { ascending: true });

    if (error) {
        console.log("Error fetching topics:", error.message);
        throw error;
    }

    return data;
}

/* Checks if a pasted URL already exists in our shared catalog for instant auto-fill */
export async function findCatalogMatch(problemUrl) {

    const { data, error } = await supabase
        .from("catalog_questions")
        .select("title, difficulty, topic_id, platform")
        .eq("problem_url", problemUrl)
        .maybeSingle();

    if (error) {
        console.log("Error checking catalog match:", error.message);
        return null;
    }

    return data;
}

/* Inserts a newly logged problem into the user's personal tracker */
export async function addProblem(problemInput) {

    const newProblem = {
        user_id: problemInput.userId,
        title: problemInput.title,
        problem_url: problemInput.problemUrl,
        platform: problemInput.platform,
        topic_id: problemInput.topicId,
        difficulty: problemInput.difficulty
    };

    const { data, error } = await supabase
        .from("user_problems")
        .insert(newProblem)
        .select()
        .single();

    if (error) {
        console.log("Error adding problem:", error.message);
        throw error;
    }

    return data;
}

/* Fetches the latest 8-10 solved problems for Prep Hub */
export async function getRecentProblems(limitCount) {

    const safeLimit = limitCount || 8;

    const { data, error } = await supabase
        .from("user_problems")
        .select("id, title, problem_url, platform, difficulty, next_review_date, review_count, created_at, topics(name)")
        .order("created_at", { ascending: false })
        .limit(safeLimit);

    if (error) {
        console.log("Error fetching recent problems:", error.message);
        throw error;
    }

    return data;
}

/* Reads pre-aggregated stats straight from our PostgreSQL View (topic_analytics) */
export async function getTopicAnalytics() {

    const { data, error } = await supabase
        .from("topic_analytics")
        .select("topic_name, total_problems, avg_ai_score, avg_confidence")
        .order("total_problems", { ascending: false });

    if (error) {
        console.log("Error fetching topic analytics:", error.message);
        throw error;
    }

    return data;
}

/* Server-side pagination + filtering for All Solved (/problems) */
export async function getPaginatedProblems(options) {

    const {
        page,
        pageSize,
        search,
        difficulty,
        platform,
        topicId
    } = options;

    const fromIndex = (page - 1) * pageSize;
    const toIndex = fromIndex + pageSize - 1;

    let query = supabase
        .from("user_problems")
        .select("id, title, problem_url, platform, difficulty, topic_id, next_review_date, review_count, created_at, topics(name)", { count: "exact" });

    if (search) {
        query = query.ilike("title", `%${search}%`);
    }

    if (difficulty && difficulty !== "All") {
        query = query.eq("difficulty", difficulty);
    }

    if (platform && platform !== "All") {
        query = query.eq("platform", platform);
    }

    if (topicId && topicId !== "All") {
        query = query.eq("topic_id", topicId);
    }

    const { data, error, count } = await query
        .order("created_at", { ascending: false })
        .range(fromIndex, toIndex);

    if (error) {
        console.log("Error fetching paginated problems:", error.message);
        throw error;
    }

    const result = {
        problems: data,
        totalCount: count
    };

    return result;
}