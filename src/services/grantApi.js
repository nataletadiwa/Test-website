/**
 * Grant API Service
 * Fetches grant opportunities from Grants.gov (public sector)
 * Private sector grants use curated sample data (Candid API requires paid subscription)
 */

// Relative URL in dev (setupProxy.js); direct API in production
const GRANTS_GOV_API = process.env.NODE_ENV === 'development' ? '/v1/api' : 'https://api.grants.gov/v1/api';

/**
 * Fetch grant opportunities from Grants.gov
 * @param {Object} params - Search parameters
 * @param {string} params.keyword - Search keyword
 * @param {number} params.rows - Number of results (default 20)
 * @param {string} params.oppStatuses - Status filter: "forecasted|posted" for open grants
 */
export async function fetchPublicGrants({ keyword = '', rows = 20, oppStatuses = 'forecasted|posted' } = {}) {
  try {
    const response = await fetch(`${GRANTS_GOV_API}/search2`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        keyword: keyword || undefined,
        rows: Math.min(rows, 50),
        oppStatuses,
        agencies: '',
        eligibilities: '',
        aln: '',
        fundingCategories: '',
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data?.data?.oppHits || data?.oppHits || [];
  } catch (error) {
    console.error('Grants.gov API error:', error);
    throw error;
  }
}

/**
 * Fetch full details for a specific opportunity
 */
export async function fetchOpportunityDetails(oppId) {
  try {
    const response = await fetch(`${GRANTS_GOV_API}/fetchOpportunity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oppId }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Fetch opportunity error:', error);
    throw error;
  }
}
