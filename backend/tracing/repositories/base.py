from abc import ABC, abstractmethod


class BaseTraceRepository(ABC):
    @abstractmethod
    def save(self, trace: dict):
        pass

    @abstractmethod
    def get_all_for_object(self, object_id: str, object_type: str):
        pass

    @abstractmethod
    def get_all_for_objects(self, object_ids: list, object_type: str):
        pass
