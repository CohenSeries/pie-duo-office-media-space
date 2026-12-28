/**
 * Cohen Series Bible — interlinear alignment contract.
 *
 * This module validates editorially curated token relationships. It does not
 * translate, tokenize source languages, infer morphology, or claim a link is
 * linguistically correct. Those require verified source editions and review.
 */
export type ScriptureToken = {
  id: string;
  surface: string;
  language: "Hebrew" | "Aramaic" | "Greek" | "English";
  lemma?: string;
  transliteration?: string;
  strongs?: string;
  morphology?: string;
  sourceRef?: string;
};

export type AlignmentRelation =
  | "one-to-one"
  | "one-to-many"
  | "many-to-one"
  | "source-only"
  | "target-only";

export type AlignmentLink = {
  id: string;
  sourceTokenIds: string[];
  targetTokenIds: string[];
  relation: AlignmentRelation;
  status: "verified" | "review" | "unverified";
  note?: string;
};

export type InterlinearPassage = {
  id: string;
  sourceLanguage: "Hebrew" | "Aramaic" | "Greek";
  targetLanguage: "English";
  sourceTokens: ScriptureToken[];
  targetTokens: ScriptureToken[];
  links: AlignmentLink[];
};

export type AlignmentIssue = {
  code: "EMPTY_ID" | "DUPLICATE_TOKEN_ID" | "DUPLICATE_LINK_ID"
    | "EMPTY_SURFACE" | "UNKNOWN_SOURCE_TOKEN" | "UNKNOWN_TARGET_TOKEN"
    | "EMPTY_LINK" | "RELATION_MISMATCH" | "UNMAPPED_SOURCE_TOKEN"
    | "UNMAPPED_TARGET_TOKEN";
  message: string;
};

export function classifyAlignment(sourceCount: number, targetCount: number): AlignmentRelation | null {
  if (!Number.isInteger(sourceCount) || !Number.isInteger(targetCount)
    || sourceCount < 0 || targetCount < 0 || sourceCount + targetCount === 0) return null;
  if (sourceCount === 1 && targetCount === 1) return "one-to-one";
  if (sourceCount === 1 && targetCount > 1) return "one-to-many";
  if (sourceCount > 1 && targetCount === 1) return "many-to-one";
  if (sourceCount > 0 && targetCount === 0) return "source-only";
  if (sourceCount === 0 && targetCount > 0) return "target-only";
  return null;
}

export function validateInterlinearPassage(passage: InterlinearPassage): AlignmentIssue[] {
  const issues: AlignmentIssue[] = [];
  const sourceIds = new Set<string>();
  const targetIds = new Set<string>();
  const linkIds = new Set<string>();
  const coveredSource = new Set<string>();
  const coveredTarget = new Set<string>();

  const inspectTokens = (tokens: ScriptureToken[], ids: Set<string>, side: string) => {
    for (const token of tokens) {
      if (!token.id.trim()) issues.push({ code: "EMPTY_ID", message: side + " token has an empty ID." });
      else if (ids.has(token.id)) issues.push({ code: "DUPLICATE_TOKEN_ID", message: "Duplicate " + side + " token ID: " + token.id });
      ids.add(token.id);
      if (!token.surface.trim()) issues.push({ code: "EMPTY_SURFACE", message: side + " token " + token.id + " has no surface text." });
    }
  };

  inspectTokens(passage.sourceTokens, sourceIds, "source");
  inspectTokens(passage.targetTokens, targetIds, "target");

  for (const link of passage.links) {
    if (!link.id.trim()) issues.push({ code: "EMPTY_ID", message: "Alignment link has an empty ID." });
    else if (linkIds.has(link.id)) issues.push({ code: "DUPLICATE_LINK_ID", message: "Duplicate alignment link ID: " + link.id });
    linkIds.add(link.id);

    const expected = classifyAlignment(link.sourceTokenIds.length, link.targetTokenIds.length);
    if (!expected) issues.push({ code: "EMPTY_LINK", message: "Alignment link " + link.id + " has no tokens on either side." });
    else if (expected !== link.relation) issues.push({ code: "RELATION_MISMATCH", message: "Alignment link " + link.id + " is labeled " + link.relation + " but its token counts classify as " + expected + "." });

    for (const id of link.sourceTokenIds) {
      if (!sourceIds.has(id)) issues.push({ code: "UNKNOWN_SOURCE_TOKEN", message: "Alignment link " + link.id + " references unknown source token " + id + "." });
      else coveredSource.add(id);
    }
    for (const id of link.targetTokenIds) {
      if (!targetIds.has(id)) issues.push({ code: "UNKNOWN_TARGET_TOKEN", message: "Alignment link " + link.id + " references unknown target token " + id + "." });
      else coveredTarget.add(id);
    }
  }

  for (const id of sourceIds) if (!coveredSource.has(id))
    issues.push({ code: "UNMAPPED_SOURCE_TOKEN", message: "Source token " + id + " has no alignment link." });
  for (const id of targetIds) if (!coveredTarget.has(id))
    issues.push({ code: "UNMAPPED_TARGET_TOKEN", message: "Target token " + id + " has no alignment link." });

  return issues;
}

export function alignmentCoverage(passage: InterlinearPassage): { source: number; target: number; links: number; verifiedLinks: number; complete: boolean } {
  const sourceIds = new Set(passage.sourceTokens.map(token => token.id));
  const targetIds = new Set(passage.targetTokens.map(token => token.id));
  const coveredSource = new Set(passage.links.flatMap(link => link.sourceTokenIds));
  const coveredTarget = new Set(passage.links.flatMap(link => link.targetTokenIds));
  const valid = validateInterlinearPassage(passage).length === 0;
  return {
    source: sourceIds.size ? coveredSource.size / sourceIds.size : 0,
    target: targetIds.size ? coveredTarget.size / targetIds.size : 0,
    links: passage.links.length,
    verifiedLinks: passage.links.filter(link => link.status === "verified").length,
    complete: valid && sourceIds.size > 0 && targetIds.size > 0
      && coveredSource.size === sourceIds.size && coveredTarget.size === targetIds.size
  };
}
