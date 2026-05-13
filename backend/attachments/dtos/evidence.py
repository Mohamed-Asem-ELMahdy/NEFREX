from dataclasses import asdict, dataclass


@dataclass
class EvidenceFilterDTO:
    observation_id: str | None = None
    status: str | None = None
    display_name: str | None = None

    @property
    def get_fields(self) -> dict:
        data = asdict(self)
        return {k: v for k, v in data.items() if v}
