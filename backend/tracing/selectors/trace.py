from tracing.dependencies import trace_repository


def get_all_for_object(**kwargs):
    object_type = kwargs.get('object_type')
    object_id = kwargs.get('object_id')
    return trace_repository.get_all_for_object(object_id=object_id, object_type=object_type)


# This function is used to prefetch traces for a queryset of objects
# It is used to avoid the N+1 query problem
def prefetch_traces_for_objects(queryset, object_type_name, id_field='id', attr_name='_prefetched_traces'):
    from collections import defaultdict

    object_list = list(queryset)
    if not object_list:
        return object_list

    object_ids = [str(getattr(obj, id_field)) for obj in object_list]
    traces = trace_repository.get_all_for_objects(object_ids=object_ids, object_type=object_type_name)

    traces_map = defaultdict(list)
    for trace in traces:
        traces_map[trace.object_id].append(trace)

    for obj in object_list:
        setattr(obj, attr_name, traces_map.get(str(getattr(obj, id_field)), []))

    return object_list
