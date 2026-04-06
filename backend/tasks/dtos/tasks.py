from dataclasses import asdict, dataclass


@dataclass
class TaskFilterDTO:
    status: str | None = None
    priority: str | None = None
    include_traces: bool = False

    @property
    def get_fields(self) -> dict:
        data = asdict(self)
        data.pop('include_traces', None)
        return {k: v for k, v in data.items() if v}
