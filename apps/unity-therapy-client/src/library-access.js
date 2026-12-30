// Local demonstration of a reference-based library. Authorization must be enforced by the future API.
export function allowedExercise(exercise, folder, memberGroups, publishedIds, ownerGroup='') {
  if (!exercise || !folder) return false;
  if (folder.groupIds?.length && !folder.groupIds.some(id=>memberGroups.includes(id))) return false;
  if (ownerGroup && !memberGroups.includes(ownerGroup)) return false;
  return Boolean(folder.publicDemo || (folder.access==='all' && folder.groupIds?.some(id=>memberGroups.includes(id))) || publishedIds.includes(exercise.id));
}
export function eligibleFolder(folder, ownerId) { return !folder?.groupIds?.length || folder.groupIds.includes(ownerId); }
export function sessionTarget(session, themes, exerciseId, memberGroups) {
  if (!session?.publishedExerciseIds?.includes(exerciseId)) return null;
  const folder=themes.find(f=>f.items.some(x=>x.id===exerciseId));
  const exercise=folder?.items.find(x=>x.id===exerciseId);
  return allowedExercise(exercise,folder,memberGroups,session.publishedExerciseIds,session.groupId||'')?{folderId:folder.id,exerciseId}:null;
}
